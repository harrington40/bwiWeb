'use client';

import { useState, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import {
  Plus, Trash2, ChevronDown, ChevronUp,
  PenLine, RefreshCw, Target, ScanText, Sparkles, Loader2, CheckCircle2, X, Mail, ClipboardPaste, FileText, Upload,
} from 'lucide-react';
import { IResume, WorkExperience, Education, Skill, Project } from '@/lib/db/models/Resume';
import { AIAssistant } from './AIAssistant';

interface SectionEditorProps {
  resume: Partial<IResume>;
  resumeId: string;
  onChange: (updates: Partial<IResume>) => void;
  onRefresh?: () => void;
}

export function SectionEditor({ resume, resumeId, onChange, onRefresh }: SectionEditorProps) {
  const [openSection, setOpenSection] = useState<string>('personal');
  const toggle = (id: string) => setOpenSection((prev) => (prev === id ? '' : id));

  return (
    <div className="space-y-2">
      <ResumeQualityCheckPanel resumeId={resumeId} resume={resume} onChange={onChange} />

      {/* ── Paste & Auto-fill panel ── */}
      <PasteResumePanel resumeId={resumeId} onParsed={onChange} onRefresh={onRefresh} />

      <Accordion id="personal" label="Personal Info" open={openSection === 'personal'} onToggle={toggle}>
        <PersonalInfoForm
          data={resume.personalInfo}
          resumeId={resumeId}
          onChange={(personalInfo) => onChange({ personalInfo })}
        />
      </Accordion>

      <Accordion id="experience" label="Work Experience" open={openSection === 'experience'} onToggle={toggle}>
        <ExperienceForm
          items={resume.workExperience ?? []}
          resumeId={resumeId}
          onChange={(workExperience) => onChange({ workExperience })}
        />
      </Accordion>

      <Accordion id="education" label="Education" open={openSection === 'education'} onToggle={toggle}>
        <EducationForm
          items={resume.education ?? []}
          onChange={(education) => onChange({ education })}
        />
      </Accordion>

      <Accordion id="skills" label="Skills" open={openSection === 'skills'} onToggle={toggle}>
        <SkillsForm
          items={resume.skills ?? []}
          onChange={(skills) => onChange({ skills })}
        />
      </Accordion>

      <Accordion id="projects" label="Projects" open={openSection === 'projects'} onToggle={toggle}>
        <ProjectsForm
          items={resume.projects ?? []}
          onChange={(projects) => onChange({ projects })}
        />
      </Accordion>

      <Accordion id="cover-letter" label="Cover Letter" open={openSection === 'cover-letter'} onToggle={toggle}>
        <CoverLetterForm resumeId={resumeId} />
      </Accordion>
    </div>
  );
}

type ReviewIssue = {
  severity: 'high' | 'medium' | 'low';
  section: string;
  field: string;
  original: string;
  problem: string;
  suggestion: string;
};

type ReviewData = {
  overallScore: number;
  summary: string[];
  issues: ReviewIssue[];
};

function applySuggestionToResume(resume: Partial<IResume>, issue: ReviewIssue): Partial<IResume> {
  const original = issue.original?.trim();
  const suggestion = issue.suggestion?.trim();
  if (!suggestion) return {};

  const section = issue.section.toLowerCase();
  const field = issue.field.toLowerCase();

  // Personal info direct field updates
  if (section.includes('personal')) {
    const map: Record<string, keyof NonNullable<IResume['personalInfo']>> = {
      firstname: 'firstName',
      lastname: 'lastName',
      email: 'email',
      phone: 'phone',
      location: 'location',
      linkedin: 'linkedin',
      github: 'github',
      website: 'website',
      summary: 'summary',
    };
    const compact = field.replace(/[^a-z]/g, '');
    const key = map[compact];
    if (key) {
      return {
        personalInfo: {
          ...(resume.personalInfo ?? { firstName: '', lastName: '', email: '' }),
          [key]: suggestion,
        },
      };
    }
  }

  // Experience bullet replacements
  if (section.includes('work') || section.includes('experience')) {
    const workExperience = (resume.workExperience ?? []).map((exp) => {
      const next = { ...exp };
      if (field.includes('bullet') && original) {
        next.bullets = (next.bullets ?? []).map((b) => (b.trim() === original ? suggestion : b));
      }
      if (field.includes('title') && original && next.title.trim() === original) next.title = suggestion;
      if (field.includes('company') && original && next.company.trim() === original) next.company = suggestion;
      return next;
    });
    return { workExperience };
  }

  // Education text replacements
  if (section.includes('education')) {
    const education = (resume.education ?? []).map((edu) => {
      const next = { ...edu };
      if (field.includes('institution') && original && next.institution.trim() === original) next.institution = suggestion;
      if (field.includes('degree') && original && next.degree.trim() === original) next.degree = suggestion;
      if (field.includes('field') && original && next.field.trim() === original) next.field = suggestion;
      return next;
    });
    return { education };
  }

  // Project text replacements
  if (section.includes('project')) {
    const projects = (resume.projects ?? []).map((proj) => {
      const next = { ...proj };
      if (field.includes('description') && original && next.description.trim() === original) next.description = suggestion;
      if (field.includes('name') && original && next.name.trim() === original) next.name = suggestion;
      if (field.includes('bullet') && original) {
        next.bullets = (next.bullets ?? []).map((b) => (b.trim() === original ? suggestion : b));
      }
      return next;
    });
    return { projects };
  }

  // Skills simple name replacement
  if (section.includes('skill')) {
    const skills = (resume.skills ?? []).map((sk) => {
      if (original && sk.name.trim() === original) return { ...sk, name: suggestion };
      return sk;
    });
    return { skills };
  }

  // Fallback: if the issue points to summary and no section parsing matched
  if (field.includes('summary')) {
    return {
      personalInfo: {
        ...(resume.personalInfo ?? { firstName: '', lastName: '', email: '' }),
        summary: suggestion,
      },
    };
  }

  return {};
}

function ResumeQualityCheckPanel({
  resumeId,
  resume,
  onChange,
}: {
  resumeId: string;
  resume: Partial<IResume>;
  onChange: (updates: Partial<IResume>) => void;
}) {
  const [report, setReport] = useState<ReviewData | null>(null);
  const [appliedKeys, setAppliedKeys] = useState<Set<string>>(new Set());

  const scoreColor =
    report == null
      ? 'text-gray-500'
      : report.overallScore >= 85
      ? 'text-green-600'
      : report.overallScore >= 65
      ? 'text-yellow-600'
      : 'text-red-600';

  const badgeClass = (severity: ReviewIssue['severity']) => {
    if (severity === 'high') return 'bg-red-50 text-red-700 border-red-200';
    if (severity === 'medium') return 'bg-amber-50 text-amber-700 border-amber-200';
    return 'bg-blue-50 text-blue-700 border-blue-200';
  };

  const applyOne = (issue: ReviewIssue, idx: number) => {
    const updates = applySuggestionToResume(resume, issue);
    if (Object.keys(updates).length === 0) return;
    onChange(updates);
    setAppliedKeys((prev) => {
      const next = new Set(prev);
      next.add(`${issue.section}-${issue.field}-${idx}`);
      return next;
    });
  };

  return (
    <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-indigo-700">
            <ScanText size={15} /> AI Grammar & Formatting Check
          </div>
          <p className="text-xs text-indigo-600 mt-1">
            Finds grammar, punctuation, tense, and consistency issues across your resume.
          </p>
        </div>
        <AIAssistant
          resumeId={resumeId}
          action="review"
          label="Run Check"
          onResult={(result) => {
            const r = result as { data: ReviewData };
            setReport(r.data);
          }}
        />
      </div>

      {report && (
        <div className="mt-3 space-y-3">
          <div className="flex items-center gap-3">
            <div className={`text-2xl font-bold ${scoreColor}`}>{report.overallScore}</div>
            <div>
              <div className="text-sm font-semibold text-gray-800">Quality Score</div>
              <div className="text-xs text-gray-500">Grammar and formatting quality out of 100</div>
            </div>
          </div>

          {report.summary.length > 0 && (
            <div className="rounded-lg border border-indigo-100 bg-white p-3">
              <div className="text-xs font-semibold text-gray-700 mb-1">Key Findings</div>
              <ul className="space-y-1">
                {report.summary.map((item, i) => (
                  <li key={i} className="text-xs text-gray-600">• {item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {report.issues.map((issue, idx) => (
              <div key={`${issue.section}-${issue.field}-${idx}`} className="rounded-lg border border-gray-200 bg-white p-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`inline-flex items-center px-2 py-0.5 text-[10px] font-semibold border rounded-full uppercase ${badgeClass(issue.severity)}`}>
                    {issue.severity}
                  </span>
                  <span className="text-xs font-medium text-gray-700">
                    {issue.section} · {issue.field}
                  </span>
                </div>
                <p className="text-xs text-gray-500"><span className="font-semibold text-gray-600">Issue:</span> {issue.problem}</p>
                {issue.original && (
                  <p className="text-xs text-gray-500 mt-1"><span className="font-semibold text-gray-600">Original:</span> {issue.original}</p>
                )}
                <p className="text-xs text-green-700 mt-1"><span className="font-semibold">Suggested:</span> {issue.suggestion}</p>
                <button
                  onClick={() => applyOne(issue, idx)}
                  disabled={appliedKeys.has(`${issue.section}-${issue.field}-${idx}`)}
                  className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold rounded-md border border-indigo-200 text-indigo-700 bg-indigo-50 hover:bg-indigo-100 disabled:opacity-50"
                >
                  {appliedKeys.has(`${issue.section}-${issue.field}-${idx}`) ? 'Applied' : 'Apply Suggestion'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Paste & Auto-fill Panel ───────────────────────────────────────────────────

function PasteResumePanel({
  resumeId,
  onParsed,
  onRefresh,
}: {
  resumeId: string;
  onParsed: (updates: Partial<IResume>) => void;
  onRefresh?: () => void;
}) {
  const [open, setOpen]           = useState(false);
  const [mode, setMode]           = useState<'text' | 'pdf'>('text');
  const [text, setText]           = useState('');
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');
  const [done, setDone]           = useState(false);
  const [pdfName, setPdfName]     = useState('');
  const [extracting, setExtracting] = useState(false);
  const fileRef                   = useRef<HTMLInputElement>(null);

  const handleProcess = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError('');
    setDone(false);
    try {
      const res = await fetch('/api/ai/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'paste-resume', resumeId, rawText: text }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? 'Processing failed');
      if (onRefresh) {
        onRefresh();
      } else {
        onParsed(json.data.data);
      }
      setDone(true);
      setText('');
      setPdfName('');
      setOpen(false);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handlePdfFile = async (file: File) => {
    if (!file || file.type !== 'application/pdf') {
      setError('Please select a valid PDF file.');
      return;
    }
    setExtracting(true);
    setError('');
    setPdfName(file.name);
    try {
      const { extractTextFromPdf } = await import('@/lib/pdf/extractTextFromPdf');
      const extracted = await extractTextFromPdf(file);
      if (!extracted.trim()) throw new Error('Could not extract text from this PDF. Try copy-pasting instead.');
      setText(extracted);
    } catch (err) {
      setError((err as Error).message);
      setPdfName('');
    } finally {
      setExtracting(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handlePdfFile(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  return (
    <div className="rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50 overflow-hidden">
      <button
        onClick={() => { setOpen((p) => !p); setError(''); }}
        className="w-full flex items-center gap-2 px-4 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-100 transition-colors"
      >
        <ClipboardPaste size={16} />
        Import your existing resume — AI will restructure it into the template
        <span className="ml-auto text-xs font-normal text-indigo-400">
          {open ? 'Cancel' : 'Click to expand'}
        </span>
      </button>

      {open && (
        <div className="px-4 pb-4 border-t border-indigo-200">
          {/* Mode tabs */}
          <div className="flex gap-1 mt-3 mb-3 bg-indigo-100 rounded-lg p-1 w-fit">
            <button
              onClick={() => { setMode('text'); setError(''); }}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                mode === 'text' ? 'bg-white text-indigo-700 shadow-sm' : 'text-indigo-500 hover:text-indigo-700'
              }`}
            >
              <ClipboardPaste size={13} /> Paste Text
            </button>
            <button
              onClick={() => { setMode('pdf'); setError(''); }}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                mode === 'pdf' ? 'bg-white text-indigo-700 shadow-sm' : 'text-indigo-500 hover:text-indigo-700'
              }`}
            >
              <FileText size={13} /> Upload PDF
            </button>
          </div>

          {mode === 'text' ? (
            <>
              <p className="text-xs text-indigo-600 mb-2">
                Paste any plain-text resume below. Mistral AI will parse every section and rewrite
                bullets into ATS-ready achievement statements.
              </p>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={12}
                placeholder="Paste your full resume here…"
                className="w-full border border-indigo-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-y"
              />
            </>
          ) : (
            <>
              <p className="text-xs text-indigo-600 mb-2">
                Upload a PDF resume. We&apos;ll extract the text and use Mistral AI to fill your template.
              </p>
              {/* Drop zone */}
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={() => fileRef.current?.click()}
                className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-indigo-300 rounded-lg py-8 cursor-pointer hover:bg-indigo-100 transition-colors"
              >
                <input
                  ref={fileRef}
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handlePdfFile(file);
                    e.target.value = '';
                  }}
                />
                {extracting ? (
                  <><Loader2 size={24} className="animate-spin text-indigo-500" /><span className="text-xs text-indigo-500">Extracting text…</span></>
                ) : pdfName ? (
                  <><FileText size={24} className="text-indigo-500" /><span className="text-xs text-indigo-700 font-medium">{pdfName}</span><span className="text-xs text-green-600">Text extracted — ready to process</span></>
                ) : (
                  <><Upload size={24} className="text-indigo-400" /><span className="text-xs text-indigo-500">Drag &amp; drop or click to select a PDF</span></>
                )}
              </div>
              {text && !extracting && (
                <p className="text-xs text-indigo-500 mt-1">{text.length} characters extracted</p>
              )}
            </>
          )}

          {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
          {done && (
            <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
              <CheckCircle2 size={12} /> All sections filled! Review and edit below.
            </p>
          )}
          <div className="flex items-center gap-3 mt-3">
            <button
              onClick={handleProcess}
              disabled={loading || !text.trim()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
            >
              {loading
                ? <><Loader2 size={14} className="animate-spin" /> Processing with Mistral AI…</>
                : <><Sparkles size={14} /> Auto-fill all sections</>}
            </button>
            {mode === 'text' && (
              <span className="text-xs text-indigo-400">
                {text.length > 0 ? `${text.length} characters` : ''}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Accordion wrapper ─────────────────────────────────────────────────────────

function Accordion({
  id, label, open, onToggle, children,
}: {
  id: string; label: string; open: boolean;
  onToggle: (id: string) => void; children: React.ReactNode;
}) {
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => onToggle(id)}
        className="w-full flex items-center justify-between px-4 py-3 bg-white hover:bg-gray-50 font-medium text-sm transition-colors"
      >
        {label}
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {open && <div className="p-4 border-t border-gray-100 bg-gray-50">{children}</div>}
    </div>
  );
}

// ── Personal Info Form ────────────────────────────────────────────────────────

function PersonalInfoForm({
  data, resumeId, onChange,
}: {
  data: IResume['personalInfo'] | undefined;
  resumeId: string;
  onChange: (d: IResume['personalInfo']) => void;
}) {
  // Use simple controlled inputs — every keystroke immediately updates the
  // parent state and the live preview, with no validation gate.
  const base: IResume['personalInfo'] = data ?? { firstName: '', lastName: '', email: '' };
  const fire = (field: keyof IResume['personalInfo'], value: string) =>
    onChange({ ...base, [field]: value });

  return (
    <div className="grid grid-cols-2 gap-3">
      <Field label="First Name"   value={data?.firstName ?? ''} onChange={(e) => fire('firstName',  e.target.value)} />
      <Field label="Last Name"    value={data?.lastName  ?? ''} onChange={(e) => fire('lastName',   e.target.value)} />
      <Field label="Email" type="email" value={data?.email ?? ''} onChange={(e) => fire('email', e.target.value)} />
      <Field label="Phone"        value={data?.phone    ?? ''} onChange={(e) => fire('phone',     e.target.value)} />
      <Field label="Location"     value={data?.location ?? ''} onChange={(e) => fire('location',  e.target.value)} className="col-span-2" />
      <Field label="LinkedIn URL" value={data?.linkedin ?? ''} onChange={(e) => fire('linkedin',  e.target.value)} className="col-span-2" />
      <Field label="GitHub URL"   value={data?.github   ?? ''} onChange={(e) => fire('github',    e.target.value)} className="col-span-2" />
      <div className="col-span-2">
        <label className="block text-xs font-medium text-gray-600 mb-1">Professional Summary</label>
        <textarea
          value={data?.summary ?? ''}
          onChange={(e) => fire('summary', e.target.value)}
          rows={4}
          className="w-full border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <div className="mt-1">
          <AIAssistant
            resumeId={resumeId}
            action="summary"
            label="AI Generate Summary"
            onResult={(result) => {
              const r = result as { data: string };
              onChange({ ...base, summary: r.data });
            }}
          />
        </div>
      </div>
    </div>
  );
}

// ── Experience Card (sub-component so it has its own state) ───────────────────

type AiPanel = 'none' | 'draft' | 'rewrite' | 'tailor' | 'extract';

function ExperienceCard({
  exp,
  resumeId,
  onUpdate,
  onRemove,
}: {
  exp: WorkExperience;
  resumeId: string;
  onUpdate: (patch: Partial<WorkExperience>) => void;
  onRemove: () => void;
}) {
  const [aiPanel, setAiPanel] = useState<AiPanel>('none');
  const [panelText, setPanelText] = useState('');
  const [loading, setLoading] = useState(false);
  const [panelError, setPanelError] = useState('');

  const togglePanel = (p: AiPanel) => {
    setAiPanel((prev) => (prev === p ? 'none' : p));
    setPanelText('');
    setPanelError('');
  };

  const callEnhance = async (body: Record<string, unknown>) => {
    setLoading(true);
    setPanelError('');
    try {
      const res = await fetch('/api/ai/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? 'AI request failed');
      return json;
    } catch (err) {
      setPanelError((err as Error).message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleDraftBullets = async () => {
    if (!panelText.trim()) return;
    const json = await callEnhance({
      action: 'draft-bullets', resumeId, experienceId: exp.id, rawHistory: panelText,
    });
    if (json) { onUpdate({ bullets: json.data.data, aiEnhanced: true }); setAiPanel('none'); }
  };

  const handleRewrite = async () => {
    const json = await callEnhance({ action: 'rewrite', resumeId, experienceId: exp.id });
    if (json) { onUpdate({ bullets: json.data.data, aiEnhanced: true }); setAiPanel('none'); }
  };

  const handleTailor = async () => {
    if (!panelText.trim()) return;
    const json = await callEnhance({
      action: 'tailor', resumeId, experienceId: exp.id, jobDescription: panelText,
    });
    if (json) { onUpdate({ bullets: json.data.data, aiEnhanced: true }); setAiPanel('none'); }
  };

  const handleExtract = async () => {
    if (!panelText.trim()) return;
    const json = await callEnhance({ action: 'extract-fields', resumeId, rawText: panelText });
    if (json) {
      const f = json.data.data;
      onUpdate({
        title:     f.title     || exp.title,
        company:   f.company   || exp.company,
        location:  f.location  ?? exp.location,
        startDate: f.startDate ?? exp.startDate,
        endDate:   f.endDate   ?? exp.endDate,
        current:   f.current   ?? exp.current,
        bullets:   Array.isArray(f.bullets) && f.bullets.length ? f.bullets : exp.bullets,
        aiEnhanced: true,
      });
      setAiPanel('none');
    }
  };

  const aiButtons: { panel: AiPanel; label: string; icon: React.ReactNode; color: string }[] = [
    { panel: 'draft',   label: 'Draft from raw',  icon: <PenLine size={11} />,   color: 'text-violet-600 border-violet-200 bg-violet-50 hover:bg-violet-100' },
    { panel: 'rewrite', label: 'Rewrite',          icon: <RefreshCw size={11} />, color: 'text-blue-600   border-blue-200   bg-blue-50   hover:bg-blue-100'   },
    { panel: 'tailor',  label: 'Tailor to JD',     icon: <Target size={11} />,    color: 'text-emerald-600 border-emerald-200 bg-emerald-50 hover:bg-emerald-100' },
    { panel: 'extract', label: 'Extract fields',   icon: <ScanText size={11} />,  color: 'text-amber-600  border-amber-200  bg-amber-50  hover:bg-amber-100'  },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-md p-3 relative">
      <button onClick={onRemove} className="absolute top-2 right-2 text-red-400 hover:text-red-600">
        <Trash2 size={14} />
      </button>

      {/* ── Core fields ── */}
      <div className="grid grid-cols-2 gap-2 mb-2">
        <Field label="Job Title"           value={exp.title}      onChange={(e) => onUpdate({ title: e.target.value })} />
        <Field label="Company"             value={exp.company}    onChange={(e) => onUpdate({ company: e.target.value })} />
        <Field label="Start Date (YYYY-MM)" value={exp.startDate ?? ''} onChange={(e) => onUpdate({ startDate: e.target.value })} />
        <Field label="End Date"            value={exp.endDate ?? ''} onChange={(e) => onUpdate({ endDate: e.target.value })} placeholder="Present" />
      </div>

      {/* ── Bullets ── */}
      <label className="block text-xs font-medium text-gray-600 mb-1">Bullet Points</label>
      {exp.bullets.map((b, bi) => (
        <div key={bi} className="flex gap-1 mb-1">
          <input
            value={b}
            onChange={(e) => {
              const bullets = [...exp.bullets];
              bullets[bi] = e.target.value;
              onUpdate({ bullets });
            }}
            className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm"
          />
          <button
            onClick={() => onUpdate({ bullets: exp.bullets.filter((_, i) => i !== bi) })}
            className="text-red-300 hover:text-red-500"
          >
            <Trash2 size={12} />
          </button>
        </div>
      ))}
      <div className="flex gap-2 mt-1 mb-3">
        <button
          onClick={() => onUpdate({ bullets: [...exp.bullets, ''] })}
          className="text-xs text-indigo-600 hover:underline"
        >
          + Add bullet
        </button>
        <AIAssistant
          resumeId={resumeId}
          experienceId={exp.id}
          action="bullets"
          label="AI Enhance"
          onResult={(result) => {
            const r = result as { data: string[] };
            onUpdate({ bullets: r.data, aiEnhanced: true });
          }}
        />
      </div>

      {/* ── AI Tools Bar ── */}
      <div className="flex flex-wrap gap-1 pt-2 border-t border-gray-100">
        {aiButtons.map(({ panel, label, icon, color }) => (
          <button
            key={panel}
            onClick={() => togglePanel(panel)}
            className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded border transition-colors ${color} ${aiPanel === panel ? 'ring-1 ring-offset-0 ring-current' : ''}`}
          >
            {icon}{label}
          </button>
        ))}
      </div>

      {/* ── AI Panel ── */}
      {aiPanel !== 'none' && (
        <div className="mt-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-600">
              {aiPanel === 'draft'   && '✦ Draft bullets from raw job history'}
              {aiPanel === 'rewrite' && '✦ Rewrite bullets for clarity & tone'}
              {aiPanel === 'tailor'  && '✦ Tailor bullets to a job description'}
              {aiPanel === 'extract' && '✦ Extract all fields from raw text'}
            </span>
            <button onClick={() => setAiPanel('none')} className="text-gray-400 hover:text-gray-600"><X size={13} /></button>
          </div>

          {aiPanel === 'rewrite' ? (
            <p className="text-xs text-gray-500 mb-2">
              Will rewrite {exp.bullets.length} existing bullet{exp.bullets.length !== 1 ? 's' : ''} for stronger language and clarity.
            </p>
          ) : (
            <textarea
              value={panelText}
              onChange={(e) => setPanelText(e.target.value)}
              rows={4}
              placeholder={
                aiPanel === 'draft'
                  ? 'Paste your raw job history here — e.g. "I managed a team, built a dashboard, reduced costs…"'
                  : aiPanel === 'tailor'
                  ? 'Paste the target job description here…'
                  : 'Paste any raw text about this role — the AI will extract title, company, dates and bullet points.'
              }
              className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          )}

          {panelError && (
            <p className="text-xs text-red-500 mt-1">{panelError}</p>
          )}

          <button
            disabled={loading || (aiPanel !== 'rewrite' && !panelText.trim())}
            onClick={
              aiPanel === 'draft'   ? handleDraftBullets :
              aiPanel === 'rewrite' ? handleRewrite       :
              aiPanel === 'tailor'  ? handleTailor        :
              handleExtract
            }
            className="mt-2 inline-flex items-center gap-1.5 text-xs px-3 py-1.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            {loading ? <Loader2 size={11} className="animate-spin" /> : <Sparkles size={11} />}
            {loading ? 'Working…' : 'Apply with Mistral AI'}
          </button>
        </div>
      )}
    </div>
  );
}

// ── Experience Form ───────────────────────────────────────────────────────────

function ExperienceForm({
  items, resumeId, onChange,
}: {
  items: WorkExperience[]; resumeId: string; onChange: (items: WorkExperience[]) => void;
}) {
  const add = () =>
    onChange([...items, { id: uuidv4(), company: '', title: '', startDate: '', current: false, bullets: [''], aiEnhanced: false }]);

  const update = (id: string, patch: Partial<WorkExperience>) =>
    onChange(items.map((i) => (i.id === id ? { ...i, ...patch } : i)));

  const remove = (id: string) => onChange(items.filter((i) => i.id !== id));

  return (
    <div className="space-y-4">
      {items.map((exp) => (
        <ExperienceCard
          key={exp.id}
          exp={exp}
          resumeId={resumeId}
          onUpdate={(patch) => update(exp.id, patch)}
          onRemove={() => remove(exp.id)}
        />
      ))}
      <button onClick={add} className="flex items-center gap-1 text-sm text-indigo-600 hover:underline">
        <Plus size={14} /> Add Experience
      </button>
    </div>
  );
}

// ── Education Form ────────────────────────────────────────────────────────────

function EducationForm({ items, onChange }: { items: Education[]; onChange: (i: Education[]) => void }) {
  const add    = () => onChange([...items, { id: uuidv4(), institution: '', degree: '', field: '', startDate: '' }]);
  const update = (id: string, patch: Partial<Education>) => onChange(items.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  const remove = (id: string) => onChange(items.filter((i) => i.id !== id));

  return (
    <div className="space-y-3">
      {items.map((edu) => (
        <div key={edu.id} className="bg-white border border-gray-200 rounded-md p-3 relative">
          <button onClick={() => remove(edu.id)} className="absolute top-2 right-2 text-red-400"><Trash2 size={14} /></button>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Degree"        value={edu.degree}      onChange={(e) => update(edu.id, { degree: e.target.value })} />
            <Field label="Field of Study" value={edu.field}      onChange={(e) => update(edu.id, { field: e.target.value })} />
            <Field label="Institution"   value={edu.institution} onChange={(e) => update(edu.id, { institution: e.target.value })} className="col-span-2" />
            <Field label="Start"         value={edu.startDate ?? ''} onChange={(e) => update(edu.id, { startDate: e.target.value })} />
            <Field label="End"           value={edu.endDate ?? ''}   onChange={(e) => update(edu.id, { endDate: e.target.value })} placeholder="Present" />
          </div>
        </div>
      ))}
      <button onClick={add} className="flex items-center gap-1 text-sm text-indigo-600 hover:underline">
        <Plus size={14} /> Add Education
      </button>
    </div>
  );
}

// ── Skills Form ───────────────────────────────────────────────────────────────

function SkillsForm({ items, onChange }: { items: Skill[]; onChange: (i: Skill[]) => void }) {
  const add = () => onChange([...items, { id: uuidv4(), name: '' }]);
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-2">
        {items.map((skill) => (
          <div key={skill.id} className="flex items-center gap-1 bg-white border border-gray-200 rounded px-2 py-1">
            <input
              value={skill.name}
              onChange={(e) => onChange(items.map((s) => s.id === skill.id ? { ...s, name: e.target.value } : s))}
              className="text-sm w-24 outline-none"
              placeholder="Skill name"
            />
            <button onClick={() => onChange(items.filter((s) => s.id !== skill.id))} className="text-red-300"><Trash2 size={11} /></button>
          </div>
        ))}
      </div>
      <button onClick={add} className="flex items-center gap-1 text-sm text-indigo-600 hover:underline">
        <Plus size={14} /> Add Skill
      </button>
    </div>
  );
}

// ── Projects Form ─────────────────────────────────────────────────────────────

function ProjectsForm({ items, onChange }: { items: Project[]; onChange: (i: Project[]) => void }) {
  const add    = () => onChange([...items, { id: uuidv4(), name: '', description: '', technologies: [], bullets: [] }]);
  const update = (id: string, patch: Partial<Project>) => onChange(items.map((i) => (i.id === id ? { ...i, ...patch } : i)));

  return (
    <div className="space-y-3">
      {items.map((proj) => (
        <div key={proj.id} className="bg-white border border-gray-200 rounded-md p-3 relative">
          <button onClick={() => onChange(items.filter((p) => p.id !== proj.id))} className="absolute top-2 right-2 text-red-400"><Trash2 size={14} /></button>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Project Name" value={proj.name} onChange={(e) => update(proj.id, { name: e.target.value })} />
            <Field label="Technologies (comma separated)" value={proj.technologies.join(', ')} onChange={(e) => update(proj.id, { technologies: e.target.value.split(',').map((t) => t.trim()) })} />
            <div className="col-span-2">
              <label className="block text-xs text-gray-600 mb-1">Description</label>
              <textarea value={proj.description} onChange={(e) => update(proj.id, { description: e.target.value })} rows={2} className="w-full border border-gray-300 rounded px-2 py-1 text-sm" />
            </div>
          </div>
        </div>
      ))}
      <button onClick={add} className="flex items-center gap-1 text-sm text-indigo-600 hover:underline">
        <Plus size={14} /> Add Project
      </button>
    </div>
  );
}

// ── Cover Letter Form ─────────────────────────────────────────────────────────

function CoverLetterForm({ resumeId }: { resumeId: string }) {
  const [jobTitle, setJobTitle]     = useState('');
  const [company, setCompany]       = useState('');
  const [jobDesc, setJobDesc]       = useState('');
  const [letter, setLetter]         = useState('');
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState('');
  const [copied, setCopied]         = useState(false);

  const generate = async () => {
    if (!jobTitle.trim() || !company.trim()) return;
    setLoading(true); setError('');
    try {
      const res  = await fetch('/api/ai/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'cover-letter', resumeId, jobTitle, company, jobDescription: jobDesc }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? 'Generation failed');
      setLetter(json.data.data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const copyLetter = () => {
    navigator.clipboard.writeText(letter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-3">
      <p className="text-xs text-gray-500">Generate a tailored cover letter draft using Mistral AI. Fill in the role details below.</p>
      <div className="grid grid-cols-2 gap-2">
        <Field label="Job Title" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
        <Field label="Company"   value={company}  onChange={(e) => setCompany(e.target.value)} />
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Job Description (optional)</label>
        <textarea
          value={jobDesc}
          onChange={(e) => setJobDesc(e.target.value)}
          rows={4}
          placeholder="Paste the job description for a more tailored letter…"
          className="w-full border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
        />
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
      <button
        onClick={generate}
        disabled={loading || !jobTitle.trim() || !company.trim()}
        className="inline-flex items-center gap-1.5 text-xs px-3 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 transition-colors"
      >
        {loading ? <Loader2 size={12} className="animate-spin" /> : <Mail size={12} />}
        {loading ? 'Generating cover letter…' : 'Generate with Mistral AI'}
      </button>

      {letter && (
        <div className="mt-2">
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-medium text-gray-600">Generated Cover Letter</label>
            <button onClick={copyLetter} className="inline-flex items-center gap-1 text-xs text-indigo-600 hover:underline">
              {copied ? <CheckCircle2 size={11} className="text-green-500" /> : null}
              {copied ? 'Copied!' : 'Copy to clipboard'}
            </button>
          </div>
          <textarea
            value={letter}
            onChange={(e) => setLetter(e.target.value)}
            rows={12}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>
      )}
    </div>
  );
}

// ── Reusable Field ─────────────────────────────────────────────────────────────

function Field({
  label, className = '', ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; className?: string }) {
  return (
    <div className={className}>
      <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
      <input
        {...props}
        className="w-full border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
      />
    </div>
  );
}
