'use client';

import { useEffect, useState, useCallback } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Download, Save, Loader2, Target, FileText, CheckSquare, Sparkles, Settings2 } from 'lucide-react';
import type { PDFSettings } from '@/components/Resume/ResumePDFDocument';
import { SectionEditor } from '@/components/ResumeBuilder/SectionEditor';
import { ResumePreview } from '@/components/Resume/ResumePreview';
import { TemplateCard } from '@/components/Templates/TemplateCard';
import { AIAssistant } from '@/components/ResumeBuilder/AIAssistant';
import { DoneModal } from '@/components/ResumeBuilder/DoneModal';
import { IResume } from '@/lib/db/models/Resume';
import {
  resolveTemplateForResumeWithSource,
  rememberTemplateForResume,
  TemplateResolutionSource,
} from '@/lib/utils/templateMemory';

export default function BuilderPage({ params }: { params: { id: string } }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [resume, setResume] = useState<Partial<IResume> | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showDone, setShowDone] = useState(false);
  const [polishing, setPolishing] = useState(false);
  const [tab, setTab] = useState<'edit' | 'templates' | 'ats'>('edit');
  const [jobDescription, setJobDescription] = useState('');
  const [atsResult, setAtsResult] = useState<{
    score: number;
    missingKeywords: string[];
    suggestions: string[];
  } | null>(null);
  const [previewScale, setPreviewScale] = useState(0.6);
  const [pdfSettings, setPdfSettings] = useState<PDFSettings>({
    fontFamily: 'Helvetica',
    fontSize: 10,
    themeColor: '#4f46e5',
    documentSize: 'LETTER',
  });
  const [showStylePanel, setShowStylePanel] = useState(false);
  const [resolverSource, setResolverSource] = useState<TemplateResolutionSource>('fallback-classic');

  useEffect(() => {
    if (status === 'unauthenticated') router.replace('/login');
  }, [status, router]);

  useEffect(() => {
    if (status === 'authenticated') fetchResume();
  }, [status, params.id]);

  useEffect(() => {
    if (!resume?.templateId) return;
    rememberTemplateForResume(params.id, resume.templateId);
  }, [params.id, resume?.templateId]);

  const fetchResume = async () => {
    setLoading(true);
    const res = await fetch(`/api/resumes/${params.id}`);
    if (!res.ok) { router.replace('/dashboard'); return; }
    const json = await res.json();
    const data = json.data as Partial<IResume>;
    const resolution = resolveTemplateForResumeWithSource({
      resumeId: params.id,
      resumeTemplateId: data.templateId,
      urlTemplateId: searchParams.get('template'),
    });
    const resolvedTemplateId = resolution.templateId;
    setResolverSource(resolution.source);

    if (data.templateId !== resolvedTemplateId) {
      const forced = { ...data, templateId: resolvedTemplateId };
      setResume(forced);
      await fetch(`/api/resumes/${params.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ templateId: resolvedTemplateId }),
      });
      rememberTemplateForResume(params.id, resolvedTemplateId);
    } else {
      setResume(data);
      if (data.templateId) rememberTemplateForResume(params.id, data.templateId);
    }
    setLoading(false);
  };

  const saveResume = useCallback(async (updates: Partial<IResume>) => {
    setSaving(true);
    await fetch(`/api/resumes/${params.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }, [params.id]);

  const handleChange = (updates: Partial<IResume>) => {
    const merged = { ...resume, ...updates } as Partial<IResume>;
    setResume(merged);
    if (updates.templateId) {
      rememberTemplateForResume(params.id, updates.templateId);
    }
    saveResume(updates);
  };

  const exportPDF = () => window.print();

  const polishResume = async () => {
    if (!resume || polishing) return;
    setPolishing(true);
    try {
      const res = await fetch('/api/ai/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'polish-resume', resumeId: params.id }),
      });
      const json = await res.json();
      if (json.success && json.data?.data) {
        setResume((prev) => ({ ...prev, ...json.data.data }));
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
      }
    } catch { /* silent */ } finally {
      setPolishing(false);
    }
  };

  if (loading || !resume) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 size={32} className="animate-spin text-indigo-500" />
      </div>
    );
  }

  const resolverLabelMap: Record<TemplateResolutionSource, string> = {
    url: 'URL',
    'resume-db': 'DB',
    'resume-memory': 'Memory',
    'last-selected': 'Last',
    'fallback-classic': 'Fallback',
  };

  return (
    <div className="flex flex-col h-[calc(100vh-56px)]">
      {/* ── Top bar ─────────────────────────────────────────────────────── */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between gap-4">
        <input
          value={resume.title ?? ''}
          onChange={(e) => handleChange({ title: e.target.value })}
          className="text-sm font-semibold text-gray-700 bg-transparent focus:outline-none focus:ring-1 focus:ring-indigo-300 rounded px-1 min-w-0 max-w-xs"
        />
        <div className="flex items-center gap-3">
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 border border-gray-200" title="Template resolver source">
            Template: {resolverLabelMap[resolverSource]}
          </span>
          {saved && <span className="text-xs text-green-500 font-medium">Saved ✓</span>}
          {saving && <Loader2 size={14} className="animate-spin text-gray-400" />}
          <button
            onClick={exportPDF}
            className="flex items-center gap-1.5 text-sm border border-gray-300 text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download size={14} /> Export PDF
          </button>
          <button
            onClick={polishResume}
            disabled={polishing}
            className="flex items-center gap-1.5 text-sm border border-indigo-300 text-indigo-600 px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors disabled:opacity-60"
          >
            {polishing ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
            Polish with AI
          </button>
          <div className="relative">
            <button
              onClick={() => setShowStylePanel((p) => !p)}
              className="flex items-center gap-1.5 text-sm border border-gray-300 text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Settings2 size={14} /> Style
            </button>
            {showStylePanel && (
              <div className="absolute right-0 top-10 z-40 bg-white border border-gray-200 rounded-xl shadow-xl p-4 w-64 space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Font</label>
                  <select
                    value={pdfSettings.fontFamily}
                    onChange={(e) => setPdfSettings((p) => ({ ...p, fontFamily: e.target.value as PDFSettings['fontFamily'] }))}
                    className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm"
                  >
                    <option value="Helvetica">Helvetica (Sans-serif)</option>
                    <option value="Times-Roman">Times Roman (Serif)</option>
                    <option value="Courier">Courier (Monospace)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Font Size</label>
                  <select
                    value={pdfSettings.fontSize}
                    onChange={(e) => setPdfSettings((p) => ({ ...p, fontSize: Number(e.target.value) }))}
                    className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm"
                  >
                    <option value={9}>9 pt</option>
                    <option value={10}>10 pt</option>
                    <option value={11}>11 pt</option>
                    <option value={12}>12 pt</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Theme Colour</label>
                  <input
                    type="color"
                    value={pdfSettings.themeColor}
                    onChange={(e) => setPdfSettings((p) => ({ ...p, themeColor: e.target.value }))}
                    className="w-full h-8 rounded-lg border border-gray-300 cursor-pointer px-1"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Page Size</label>
                  <select
                    value={pdfSettings.documentSize}
                    onChange={(e) => setPdfSettings((p) => ({ ...p, documentSize: e.target.value as PDFSettings['documentSize'] }))}
                    className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm"
                  >
                    <option value="LETTER">US Letter</option>
                    <option value="A4">A4</option>
                  </select>
                </div>
                <button
                  onClick={() => setShowStylePanel(false)}
                  className="w-full text-xs text-center text-indigo-600 hover:underline"
                >
                  Close
                </button>
              </div>
            )}
          </div>
          <button
            onClick={() => setShowDone(true)}
            className="flex items-center gap-1.5 text-sm bg-indigo-600 text-white px-4 py-1.5 rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
          >
            <CheckSquare size={14} /> Done
          </button>
        </div>
      </div>

      {/* ── Main layout ─────────────────────────────────────────────────── */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Left Panel: tabs + editor */}
        <div className="w-[380px] shrink-0 flex flex-col border-r border-gray-200 bg-white overflow-hidden">
          {/* Tab switcher */}
          <div className="flex border-b border-gray-200">
            {[
              { id: 'edit', label: 'Edit', icon: <FileText size={13} /> },
              { id: 'templates', label: 'Templates', icon: null },
              { id: 'ats', label: 'ATS Score', icon: <Target size={13} /> },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id as typeof tab)}
                className={`flex-1 flex items-center justify-center gap-1.5 text-xs py-2.5 font-medium transition-colors ${
                  tab === t.id
                    ? 'text-indigo-600 border-b-2 border-indigo-500'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="flex-1 overflow-y-auto p-4">
            {tab === 'edit' && (
              <SectionEditor
                resume={resume}
                resumeId={params.id}
                onChange={handleChange}
                onRefresh={fetchResume}
              />
            )}

            {tab === 'templates' && (
              <div className="grid grid-cols-1 gap-3">
                {TEMPLATES.map((t) => (
                  <TemplateCard
                    key={t.id}
                    template={t}
                    selected={resume.templateId === t.id}
                    onSelect={(id) => handleChange({ templateId: id })}
                  />
                ))}
              </div>
            )}

            {tab === 'ats' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Paste Job Description
                  </label>
                  <textarea
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    rows={8}
                    className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                    placeholder="Paste the full job description here…"
                  />
                </div>
                <AIAssistant
                  resumeId={params.id}
                  action="ats"
                  label="Analyse ATS Score"
                  jobDescription={jobDescription}
                  onResult={(result) => {
                    const r = result as { data: typeof atsResult };
                    setAtsResult(r.data);
                  }}
                />
                {atsResult && (
                  <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`text-3xl font-bold ${
                          atsResult.score >= 75
                            ? 'text-green-600'
                            : atsResult.score >= 50
                            ? 'text-yellow-600'
                            : 'text-red-600'
                        }`}
                      >
                        {atsResult.score}
                      </div>
                      <div>
                        <div className="text-sm font-semibold">ATS Score</div>
                        <div className="text-xs text-gray-400">out of 100</div>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-red-600 mb-1">Missing Keywords</div>
                      <div className="flex flex-wrap gap-1">
                        {atsResult.missingKeywords.map((k) => (
                          <span key={k} className="bg-red-50 text-red-600 text-xs px-2 py-0.5 rounded-full border border-red-100">{k}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-700 mb-1">Suggestions</div>
                      <ul className="space-y-1">
                        {atsResult.suggestions.map((s, i) => (
                          <li key={i} className="text-xs text-gray-600">• {s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: live preview */}
        <div className="flex-1 bg-gray-100 overflow-auto flex flex-col items-center py-8">
          <div className="mb-3 flex items-center gap-2 text-xs text-gray-500">
            <span>Zoom:</span>
            {[0.4, 0.6, 0.8, 1].map((s) => (
              <button
                key={s}
                onClick={() => setPreviewScale(s)}
                className={`px-2 py-0.5 rounded ${previewScale === s ? 'bg-indigo-100 text-indigo-700 font-semibold' : 'hover:bg-gray-200'}`}
              >
                {Math.round(s * 100)}%
              </button>
            ))}
          </div>
          <div style={{ width: `${794 * previewScale}px`, height: `${1123 * previewScale}px` }}>
            <ResumePreview resume={resume} scale={previewScale} />
          </div>
        </div>
      </div>

      {showDone && (
        <DoneModal
          resumeId={params.id}
          resume={resume}
          settings={pdfSettings}
          onClose={() => setShowDone(false)}
        />
      )}
    </div>
  );
}
