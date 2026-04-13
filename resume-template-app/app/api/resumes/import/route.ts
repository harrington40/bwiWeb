/**
 * POST /api/resumes/import
 *
 * Accepts a multipart/form-data upload with:
 *   file       — PDF, DOCX, PNG, JPG, or WEBP (max 5 MB)
 *   templateId — which template to apply (default: 'classic')
 *   title      — optional resume title override
 *
 * Flow: OCR/text-extract → regex-parse into resume schema → save → return { resumeId }.
 * No AI calls — uses system Tesseract + pdftoppm for OCR, regex for field parsing.
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db/mongoose';
import { Resume } from '@/lib/db/models/Resume';
import { extractPdf, extractDocx, extractImage } from '@/lib/resumeOcr';
import { parseResumeText } from '@/lib/resumeParser';

// Allow up to 60 seconds for OCR processing
export const maxDuration = 60;

// ── Supported MIME types ──────────────────────────────────────────────────────

const SUPPORTED_TYPES: Record<string, 'pdf' | 'docx' | 'image'> = {
  'application/pdf': 'pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
  'image/png': 'image',
  'image/jpeg': 'image',
  'image/jpg': 'image',
  'image/webp': 'image',
};

function detectFileType(mime: string, fname: string): 'pdf' | 'docx' | 'image' | null {
  const m = SUPPORTED_TYPES[mime.toLowerCase()];
  if (m) return m;
  if (fname.endsWith('.pdf')) return 'pdf';
  if (fname.endsWith('.docx')) return 'docx';
  if (fname.endsWith('.png') || fname.endsWith('.jpg') || fname.endsWith('.jpeg') || fname.endsWith('.webp')) return 'image';
  return null;
}

// ── Handler ───────────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const userId = (session.user as { id: string }).id;

  // ── Parse multipart form ──────────────────────────────────────────────────
  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: 'Expected multipart/form-data' }, { status: 400 });
  }

  const file = formData.get('file') as File | null;
  if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 });

  const templateId  = (formData.get('templateId') as string | null) ?? 'classic';
  const customTitle = (formData.get('title') as string | null) ?? '';

  // ── Validate ──────────────────────────────────────────────────────────────
  const MAX_BYTES = 5 * 1024 * 1024;
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: 'File too large. Maximum is 5 MB.' }, { status: 413 });
  }

  const mime     = file.type.toLowerCase();
  const fname    = file.name.toLowerCase();
  const fileType = detectFileType(mime, fname);

  if (!fileType) {
    return NextResponse.json(
      { error: 'Unsupported file type. Please upload a PDF, DOCX, PNG, JPG, or WEBP.' },
      { status: 415 },
    );
  }

  // ── Extract text via OCR ──────────────────────────────────────────────────
  const arrayBuffer = await file.arrayBuffer();
  const buffer      = Buffer.from(arrayBuffer);

  let rawText = '';
  try {
    if (fileType === 'pdf')       rawText = await extractPdf(buffer);
    else if (fileType === 'docx') rawText = await extractDocx(buffer);
    else                          rawText = await extractImage(buffer, mime);
  } catch (err) {
    console.error('[import] OCR extraction error:', err);
    return NextResponse.json(
      { error: 'Could not read the file. Make sure it is a valid PDF, DOCX, or image.' },
      { status: 422 },
    );
  }

  if (!rawText.trim()) {
    return NextResponse.json(
      { error: 'No text could be extracted from this file. Try a higher-resolution scan or a text-based PDF.' },
      { status: 422 },
    );
  }

  // ── Regex-parse into resume schema ────────────────────────────────────────
  const parsed      = parseResumeText(rawText, file.name);
  const resumeTitle = customTitle || parsed.title || `Imported Resume — ${file.name}`;

  // ── Save to MongoDB ───────────────────────────────────────────────────────
  await connectDB();

  // Strip sub-documents that are missing Mongoose-required fields so validation
  // doesn't fail when the regex parser couldn't extract all details.
  const cleanWork = parsed.workExperience
    .filter((e) => e.company || e.title)
    .map((e) => ({
      ...e,
      company: e.company || e.title || 'Unknown Company',
      title:   e.title   || e.company || 'Unknown Title',
    }));

  const cleanEdu = parsed.education
    .filter((e) => e.institution)
    .map((e) => ({
      ...e,
      institution: e.institution,
      degree:      e.degree || 'Degree',
      field:       e.field  || 'General',
    }));

  const cleanProjects = parsed.projects
    .filter((e) => e.name)
    .map((e) => ({
      ...e,
      description: e.description || 'Project details',
    }));

  let resume;
  try {
    resume = await Resume.create({
      userId,
      title:      resumeTitle,
      templateId,
      personalInfo: {
        firstName:  parsed.personalInfo.firstName  || '',
        lastName:   parsed.personalInfo.lastName   || '',
        email:      parsed.personalInfo.email      || session.user.email || '',
        phone:      parsed.personalInfo.phone      ?? undefined,
        location:   parsed.personalInfo.location   ?? undefined,
        linkedin:   parsed.personalInfo.linkedin   ?? undefined,
        github:     parsed.personalInfo.github     ?? undefined,
        website:    parsed.personalInfo.website    ?? undefined,
        summary:    parsed.personalInfo.summary    ?? undefined,
      },
      workExperience: cleanWork,
      education:      cleanEdu,
      skills:         parsed.skills,
      projects:       cleanProjects,
      certifications: parsed.certifications,
      aiGenerated: false,
      status:      'draft',
    });
  } catch (err) {
    console.error('[import] Save error:', err);
    return NextResponse.json({ error: 'Failed to save resume. Some required fields could not be extracted.' }, { status: 422 });
  }

  return NextResponse.json({ success: true, resumeId: resume._id.toString() }, { status: 201 });
}
