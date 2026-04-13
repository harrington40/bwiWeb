'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { TemplateCard } from '@/components/Templates/TemplateCard';
import { TEMPLATES } from '@/lib/templates/microsoftTemplates';
import { rememberLastTemplate } from '@/lib/utils/templateMemory';
import { Loader2, Sparkles, Zap } from 'lucide-react';

const CATEGORIES = ['All', 'Professional', 'Creative', 'Executive', 'Minimalist'];

export default function TemplatesPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const useTemplate = async (templateId: string) => {
    if (!session) { router.push('/login'); return; }
    setSelected(templateId);
    setCreating(true);
    rememberLastTemplate(templateId);
    const res = await fetch('/api/resumes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ templateId, title: `Resume — ${TEMPLATES.find((t) => t.id === templateId)?.name}` }),
    });
    const json = await res.json();
    setCreating(false);
    if (json.data?._id) router.push(`/builder/${json.data._id}?template=${templateId}`);
  };

  return (
    <div>
      {/* ── Hero banner ── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-blue-700 py-16 px-4">
        <div className="absolute inset-0 bg-mesh-hero opacity-30" />
        {/* Decorative orbs */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-violet-400/20 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-1.5 text-white/90 text-sm font-medium mb-5">
            <Sparkles size={13} className="text-yellow-300" />
            6 professional designs — all ATS-optimised
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3 tracking-tight">
            Pick your perfect template
          </h1>
          <p className="text-indigo-100/80 text-lg max-w-xl mx-auto">
            Every design is based on a real Microsoft Word style, tuned for applicant-tracking systems.
          </p>
        </div>
      </div>

      {/* ── Filter strip ── */}
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-2 overflow-x-auto scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-indigo-600 text-white shadow-glow'
                  : 'bg-gray-100 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'
              }`}
            >
              {cat}
            </button>
          ))}
          <div className="ml-auto flex-shrink-0 flex items-center gap-1.5 text-xs text-gray-400">
            <Zap size={12} className="text-yellow-400" />
            AI fills it for you
          </div>
        </div>
      </div>

      {/* ── Template grid ── */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEMPLATES.map((template) => (
            <div
              key={template.id}
              className="group flex flex-col gap-3 animate-fade-up"
            >
              <div className="relative">
                <TemplateCard
                  template={template}
                  selected={selected === template.id}
                  onSelect={setSelected}
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-transparent to-indigo-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4 pointer-events-none">
                  <span className="text-white text-xs font-semibold bg-white/20 backdrop-blur px-3 py-1 rounded-full">
                    Click to select
                  </span>
                </div>
              </div>

              <button
                onClick={() => useTemplate(template.id)}
                disabled={creating && selected === template.id}
                className={`w-full py-2.5 rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  selected === template.id
                    ? 'btn-shimmer text-white shadow-glow'
                    : 'bg-gray-900 text-white hover:bg-indigo-600'
                }`}
              >
                {creating && selected === template.id ? (
                  <><Loader2 size={14} className="animate-spin" /> Creating…</>
                ) : (
                  'Use This Template →'
                )}
              </button>

              <p className="text-xs text-center text-gray-400">
                Based on Microsoft &ldquo;{template.microsoftEquivalent}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
