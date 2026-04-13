import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { resumePipeline } from '@/lib/ai/processingPipeline';
import { connectDB } from '@/lib/db/mongoose';
import { Resume } from '@/lib/db/models/Resume';
import { z } from 'zod';

const EnhanceSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('summary'),
    resumeId: z.string(),
    targetJobTitle: z.string().optional(),
  }),
  z.object({
    action: z.literal('bullets'),
    resumeId: z.string(),
    experienceId: z.string(),
    targetJobDescription: z.string().optional(),
  }),
  z.object({
    action: z.literal('ats'),
    resumeId: z.string(),
    jobDescription: z.string().min(50),
  }),
  z.object({
    action: z.literal('tailor'),
    resumeId: z.string(),
    experienceId: z.string(),
    jobDescription: z.string().min(50),
  }),
  z.object({
    action: z.literal('cover-letter'),
    resumeId: z.string(),
    jobTitle: z.string(),
    company: z.string(),
    jobDescription: z.string().optional(),
  }),
  // ── New Mistral-powered actions ──────────────────────────────────────────
  z.object({
    action: z.literal('draft-bullets'),
    resumeId: z.string(),
    experienceId: z.string(),
    rawHistory: z.string().min(20),
  }),
  z.object({
    action: z.literal('rewrite'),
    resumeId: z.string(),
    experienceId: z.string(),
  }),
  z.object({
    action: z.literal('extract-fields'),
    resumeId: z.string(),
    rawText: z.string().min(20),
  }),
  z.object({
    action: z.literal('paste-resume'),
    resumeId: z.string(),
    rawText: z.string().min(50),
  }),
  z.object({
    action: z.literal('polish-resume'),
    resumeId: z.string(),
  }),
  z.object({
    action: z.literal('review'),
    resumeId: z.string(),
  }),
]);

// POST /api/ai/enhance
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });

  const parsed = EnhanceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Validation failed', details: parsed.error.errors }, { status: 400 });
  }

  const data = parsed.data;
  const userId = (session.user as { id: string }).id;

  await connectDB();
  const resume = await Resume.findOne({ _id: data.resumeId, userId });
  if (!resume) return NextResponse.json({ error: 'Resume not found' }, { status: 404 });

  try {
    switch (data.action) {
      case 'summary': {
        const result = await resumePipeline.generateSummary(resume.toObject(), data.targetJobTitle);
        // Persist generated summary
        await Resume.updateOne({ _id: resume._id }, { 'personalInfo.summary': result.data });
        return NextResponse.json({ success: true, data: result });
      }

      case 'bullets': {
        const experience = resume.workExperience.find((e) => e.id === data.experienceId);
        if (!experience) return NextResponse.json({ error: 'Experience not found' }, { status: 404 });
        const result = await resumePipeline.enhanceBullets(experience, data.targetJobDescription);
        // Persist enhanced bullets
        await Resume.updateOne(
          { _id: resume._id, 'workExperience.id': data.experienceId },
          { $set: { 'workExperience.$.bullets': result.data, 'workExperience.$.aiEnhanced': true } }
        );
        return NextResponse.json({ success: true, data: result });
      }

      case 'ats': {
        const result = await resumePipeline.scoreATS(resume.toObject(), data.jobDescription);
        await Resume.updateOne({ _id: resume._id }, { atsScore: result.data.score });
        return NextResponse.json({ success: true, data: result });
      }

      case 'tailor': {
        const experience = resume.workExperience.find((e) => e.id === data.experienceId);
        if (!experience) return NextResponse.json({ error: 'Experience not found' }, { status: 404 });
        const result = await resumePipeline.tailorExperience(experience, data.jobDescription);
        return NextResponse.json({ success: true, data: result });
      }

      case 'cover-letter': {
        const result = await resumePipeline.generateCoverLetter(
          resume.toObject(),
          data.jobTitle,
          data.company,
          data.jobDescription
        );
        return NextResponse.json({ success: true, data: result });
      }

      case 'draft-bullets': {
        const exp = resume.workExperience.find((e) => e.id === data.experienceId);
        if (!exp) return NextResponse.json({ error: 'Experience not found' }, { status: 404 });
        const result = await resumePipeline.draftBulletsFromHistory(
          data.rawHistory,
          exp.title,
          exp.company
        );
        await Resume.updateOne(
          { _id: resume._id, 'workExperience.id': data.experienceId },
          { $set: { 'workExperience.$.bullets': result.data, 'workExperience.$.aiEnhanced': true } }
        );
        return NextResponse.json({ success: true, data: result });
      }

      case 'rewrite': {
        const exp = resume.workExperience.find((e) => e.id === data.experienceId);
        if (!exp) return NextResponse.json({ error: 'Experience not found' }, { status: 404 });
        const result = await resumePipeline.rewriteForClarity(exp.bullets, exp.title, exp.company);
        await Resume.updateOne(
          { _id: resume._id, 'workExperience.id': data.experienceId },
          { $set: { 'workExperience.$.bullets': result.data, 'workExperience.$.aiEnhanced': true } }
        );
        return NextResponse.json({ success: true, data: result });
      }

      case 'extract-fields': {
        const result = await resumePipeline.extractFields(data.rawText);
        return NextResponse.json({ success: true, data: result });
      }

      case 'paste-resume': {
        const result = await resumePipeline.parseFullResume(data.rawText);
        if (typeof result.data !== 'object' || result.data === null || Array.isArray(result.data)) {
          return NextResponse.json({ error: 'AI could not parse the resume. Please try again.' }, { status: 500 });
        }
        // Persist restructured data back to the resume document
        await Resume.updateOne({ _id: resume._id }, { $set: result.data });
        return NextResponse.json({ success: true, data: result });
      }

      case 'polish-resume': {
        const result = await resumePipeline.polishFullResume(resume.toObject());
        if (typeof result.data !== 'object' || result.data === null || Array.isArray(result.data)) {
          return NextResponse.json({ error: 'AI could not polish the resume. Please try again.' }, { status: 500 });
        }
        // Persist all polished fields
        await Resume.updateOne({ _id: resume._id }, { $set: result.data });
        return NextResponse.json({ success: true, data: result });
      }

      case 'review': {
        const result = await resumePipeline.reviewResumeQuality(resume.toObject());
        return NextResponse.json({ success: true, data: result });
      }
    }
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
