'use client';

import { useState } from 'react';
import { Sparkles, Loader2, CheckCircle } from 'lucide-react';

interface AIAssistantProps {
  resumeId: string;
  experienceId?: string;
  action: 'summary' | 'bullets' | 'ats' | 'tailor' | 'cover-letter' | 'review';
  label: string;
  jobDescription?: string;
  onResult: (data: unknown) => void;
}

export function AIAssistant({
  resumeId,
  experienceId,
  action,
  label,
  jobDescription,
  onResult,
}: AIAssistantProps) {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const run = async () => {
    setLoading(true);
    setError('');
    setDone(false);

    try {
      const res = await fetch('/api/ai/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          resumeId,
          experienceId,
          jobDescription,
        }),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? 'AI request failed');

      onResult(json.data);
      setDone(true);
      setTimeout(() => setDone(false), 3000);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        onClick={run}
        disabled={loading}
        className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-md hover:bg-indigo-100 disabled:opacity-50 transition-colors"
      >
        {loading ? (
          <Loader2 size={12} className="animate-spin" />
        ) : done ? (
          <CheckCircle size={12} className="text-green-500" />
        ) : (
          <Sparkles size={12} />
        )}
        {loading ? 'Generating…' : done ? 'Done!' : label}
      </button>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
