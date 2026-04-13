'use client';

import Link from 'next/link';
import { Edit, Trash2, Calendar } from 'lucide-react';
import { TEMPLATES } from '@/lib/templates/microsoftTemplates';

interface ResumeCardProps {
  resume: {
    _id: string;
    title?: string;
    templateId?: string;
    status?: 'draft' | 'complete';
    atsScore?: number;
    updatedAt: string;
  };
  onDelete: (id: string) => void;
}

const ACCENT_GRADIENTS: Record<string, string> = {
  classic:    'from-slate-500 to-slate-700',
  modern:     'from-indigo-500 to-violet-600',
  executive:  'from-blue-700 to-blue-900',
  creative:   'from-emerald-400 to-teal-600',
  minimalist: 'from-gray-400 to-gray-600',
  swiss:      'from-red-500 to-rose-700',
};

export function ResumeCard({ resume, onDelete }: ResumeCardProps) {
  const updated = new Date(resume.updatedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  const template = TEMPLATES.find((t) => t.id === resume.templateId);
  const accent = ACCENT_GRADIENTS[resume.templateId ?? ''] ?? 'from-indigo-500 to-violet-600';
  const editHref = resume.templateId
    ? `/builder/${resume._id}?template=${encodeURIComponent(resume.templateId)}`
    : `/builder/${resume._id}`;

  return (
    <div className="group bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all hover:-translate-y-0.5 overflow-hidden border border-gray-100">
      {/* Gradient accent bar */}
      <div className={`h-1.5 bg-gradient-to-r ${accent}`} />

      {/* A4 mini-preview area */}
      <div className={`h-24 bg-gradient-to-br ${accent} opacity-90 flex items-center justify-center relative overflow-hidden`}>
        {/* Paper lines decoration */}
        <div className="absolute inset-0 opacity-10">
          {[20, 36, 52, 68].map((top) => (
            <div key={top} className="absolute left-8 right-8 h-px bg-white" style={{ top }} />
          ))}
        </div>
        <span className="text-white/90 text-2xl font-black tracking-tight select-none">
          {(resume.title ?? 'Untitled').charAt(0).toUpperCase()}
        </span>
      </div>

      <div className="p-4">
        {/* Title + ATS badge */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-gray-900 truncate text-sm leading-tight">
            {resume.title ?? 'Untitled Resume'}
          </h3>
          {resume.atsScore !== undefined && (
            <span
              className={`flex-shrink-0 text-xs font-bold px-2 py-0.5 rounded-full ${
                resume.atsScore >= 75
                  ? 'bg-emerald-100 text-emerald-700'
                  : resume.atsScore >= 50
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {resume.atsScore}%
            </span>
          )}
        </div>

        {template && (
          <p className="text-xs text-gray-400 mb-2">{template.name} style</p>
        )}

        <div className="flex items-center gap-1 text-xs text-gray-400 mb-4">
          <Calendar size={10} />
          <span>Updated {updated}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Link
            href={editHref}
            className={`flex-1 text-center text-xs bg-gradient-to-r ${accent} text-white py-2 rounded-xl font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5`}
          >
            <Edit size={12} /> Edit Resume
          </Link>
          <button
            onClick={() => onDelete(resume._id)}
            className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
            title="Delete resume"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
