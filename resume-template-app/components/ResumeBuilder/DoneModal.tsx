'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Download, Cloud, CheckCircle2, Loader2, Lock, X } from 'lucide-react';
import { useB2Upload } from '@/hooks/useB2Upload';
import { IResume } from '@/lib/db/models/Resume';
import type { PDFSettings } from '@/components/Resume/ResumePDFDocument';

interface Props {
  resumeId: string;
  resume: Partial<IResume>;
  settings?: PDFSettings;
  onClose: () => void;
}

export function DoneModal({ resumeId, resume, settings: _settings, onClose }: Props) {
  const { data: session } = useSession();
  const router = useRouter();
  const { upload, uploading, progress } = useB2Upload();

  const [saved, setSaved] = useState(false);
  const [cloudError, setCloudError] = useState('');
  const [pdfBusy, setPdfBusy] = useState(false);

  const tier = (session?.user as { tier?: string })?.tier ?? 'free';
  const canSaveToCloud = tier === 'pro' || tier === 'enterprise';
  const fileName = `${resume.title ?? 'resume'}.pdf`;

  const buildPdfBlobFromPreview = async (): Promise<Blob> => {
    const preview = document.getElementById('resume-preview');
    if (!preview) {
      throw new Error('Resume preview was not found.');
    }

    const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
      import('html2canvas'),
      import('jspdf'),
    ]);

    const originalTransform = preview.style.transform;
    const originalWidth = preview.style.width;
    const originalMinHeight = preview.style.minHeight;

    preview.style.transform = 'scale(1)';
    preview.style.width = '794px';
    preview.style.minHeight = '1123px';

    let canvas: HTMLCanvasElement;
    try {
      canvas = await html2canvas(preview, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });
    } finally {
      preview.style.transform = originalTransform;
      preview.style.width = originalWidth;
      preview.style.minHeight = originalMinHeight;
    }

    const pdf = new jsPDF({
      orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
      unit: 'px',
      format: [canvas.width, canvas.height],
      compress: true,
    });

    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, canvas.width, canvas.height);
    return pdf.output('blob');
  };

  const downloadPdf = async () => {
    setCloudError('');
    setPdfBusy(true);
    try {
      const blob = await buildPdfBlobFromPreview();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      setCloudError('Failed to generate PDF. Please try again.');
    } finally {
      setPdfBusy(false);
    }
  };

  const handleSaveToCloud = async () => {
    setCloudError('');
    setPdfBusy(true);
    try {
      const blob = await buildPdfBlobFromPreview();
      const file = new File([blob], fileName, { type: 'application/pdf' });
      await upload({ type: 'resume-pdf', file, resumeId });
      setSaved(true);
    } catch {
      setCloudError('Failed to save to cloud. Please try again.');
    } finally {
      setPdfBusy(false);
    }
  };

  const busy = uploading || pdfBusy;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget && !busy) onClose(); }}
    >
      <div className="w-full max-w-md bg-[#0f172a] border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-7 py-5 border-b border-white/10">
          <div>
            <h2 className="text-white font-bold text-lg">Your resume is ready!</h2>
            <p className="text-white/50 text-sm mt-0.5">
              Choose what to do next with{' '}
              <span className="text-white/80 font-medium">
                {resume.title ?? 'your resume'}
              </span>
            </p>
          </div>
          <button
            onClick={onClose}
            disabled={busy}
            className="text-white/40 hover:text-white/80 disabled:opacity-30 transition-colors ml-4"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-7 py-6 space-y-3">
          {cloudError && (
            <div className="bg-red-900/30 border border-red-500/30 text-red-300 text-sm rounded-xl px-4 py-3">
              {cloudError}
            </div>
          )}

          {/* ── Download PDF ─────────────────────────────────────────────── */}
          <button
            onClick={downloadPdf}
            disabled={busy}
            className="w-full flex items-center gap-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-60 text-white rounded-2xl px-5 py-4 text-left transition-colors"
          >
            {pdfBusy ? (
              <Loader2 size={22} className="animate-spin shrink-0" />
            ) : (
              <Download size={22} className="shrink-0" />
            )}
            <div>
              <div className="font-semibold">
                {pdfBusy ? 'Preparing PDF…' : 'Download PDF'}
              </div>
              <div className="text-xs text-indigo-200 mt-0.5">Export exact preview layout as PDF</div>
            </div>
          </button>

          {/* ── Save to Backblaze B2 ──────────────────────────────────────── */}
          {canSaveToCloud ? (
            <button
              onClick={handleSaveToCloud}
              disabled={busy || saved}
              className="w-full flex items-center gap-4 bg-emerald-700 hover:bg-emerald-600 active:bg-emerald-800 disabled:opacity-60 text-white rounded-2xl px-5 py-4 text-left transition-colors"
            >
              {uploading || pdfBusy ? (
                <Loader2 size={22} className="animate-spin shrink-0" />
              ) : saved ? (
                <CheckCircle2 size={22} className="shrink-0 text-emerald-300" />
              ) : (
                <Cloud size={22} className="shrink-0" />
              )}
              <div>
                <div className="font-semibold">
                  {saved ? 'Saved to Cloud!' : 'Save to Cloud'}
                </div>
                <div className="text-xs text-emerald-200 mt-0.5">
                  {uploading
                    ? `Uploading… ${progress}%`
                    : pdfBusy
                    ? 'Preparing PDF…'
                    : saved
                    ? 'PDF stored securely on Backblaze B2'
                    : 'Store securely on Backblaze B2 (your account)'}
                </div>
              </div>
            </button>
          ) : (
            /* Locked for free-tier users */
            <div className="w-full flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-5 py-4">
              <Lock size={22} className="shrink-0 text-white/30" />
              <div>
                <div className="font-semibold text-white/60">Save to Cloud</div>
                <div className="text-xs text-white/40 mt-0.5">
                  Available on Pro &amp; Enterprise — upgrade to store PDFs on Backblaze B2
                </div>
              </div>
            </div>
          )}

          {/* ── Footer actions ───────────────────────────────────────────── */}
          <div className="flex gap-2 pt-1">
            <button
              onClick={onClose}
              disabled={busy}
              className="flex-1 text-sm text-white/50 hover:text-white/80 disabled:opacity-30 py-3 rounded-xl hover:bg-white/5 transition-colors"
            >
              Keep editing
            </button>
            <button
              onClick={() => router.push('/dashboard')}
              disabled={busy}
              className="flex-1 text-sm text-white/50 hover:text-white/80 disabled:opacity-30 py-3 rounded-xl hover:bg-white/5 transition-colors"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
