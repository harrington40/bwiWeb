'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, Target, Clock } from 'lucide-react';

interface FundraisingData {
  enabled: boolean;
  title: string;
  goal: number;
  raised: number;
  description: string;
  endDate: string;
}

function daysRemaining(dateStr: string): number {
  const end = new Date(dateStr).getTime();
  const now = Date.now();
  return Math.max(0, Math.ceil((end - now) / (1000 * 60 * 60 * 24)));
}

export default function FundraisingThermometer() {
  const [data, setData] = useState<FundraisingData | null>(null);

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => r.json())
      .then((s) => setData(s.fundraising))
      .catch(() => {});
  }, []);

  if (!data || !data.enabled) return null;

  const pct = Math.min(Math.round((data.raised / data.goal) * 100), 100);
  const remaining = Math.max(0, data.goal - data.raised);
  const days = daysRemaining(data.endDate);

  return (
    <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-teal-900 overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-teal-400 rounded-full blur-3xl opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-56 h-56 bg-blue-400 rounded-full blur-3xl opacity-10 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-14">
        {/* Label */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="inline-flex items-center gap-2 bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">
            <Heart className="w-3.5 h-3.5" />
            Fundraising Campaign — Live Now
          </div>
        </div>

        {/* Title & desc */}
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-3">
            {data.title}
          </h2>
          <p className="text-white/65 max-w-2xl mx-auto text-base leading-relaxed">
            {data.description}
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-6 max-w-xl mx-auto mb-8 text-center">
          <div>
            <div className="text-2xl md:text-3xl font-bold font-serif text-teal-300">
              ${data.raised.toLocaleString()}
            </div>
            <div className="text-white/50 text-xs mt-1 uppercase tracking-wide">Raised</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-bold font-serif text-white">
              {pct}%
            </div>
            <div className="text-white/50 text-xs mt-1 uppercase tracking-wide">of Goal</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-bold font-serif text-white/80">
              ${data.goal.toLocaleString()}
            </div>
            <div className="text-white/50 text-xs mt-1 uppercase tracking-wide">Target</div>
          </div>
        </div>

        {/* Thermometer bar */}
        <div className="max-w-3xl mx-auto mb-4">
          <div className="relative h-8 bg-white/10 rounded-full overflow-hidden border border-white/10 shadow-inner">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-400 via-teal-500 to-teal-300 transition-all duration-1000 ease-out relative"
              style={{ width: `${pct}%` }}
            >
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent rounded-full" />
              {/* Pct label inside bar if >= 15% */}
              {pct >= 15 && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white text-xs font-bold">
                  {pct}%
                </span>
              )}
            </div>
          </div>
          <div className="flex justify-between mt-2 text-xs text-white/40 px-1">
            <span>$0</span>
            <span className="text-teal-400 font-semibold">
              ${remaining.toLocaleString()} still needed
            </span>
            <span>${data.goal.toLocaleString()}</span>
          </div>
        </div>

        {/* CTA row */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <Link
            href="/giving"
            className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-200 shadow-lg shadow-teal-900/40 hover:shadow-xl active:scale-95"
          >
            <Heart className="w-4 h-4" />
            Give to This Campaign
          </Link>
          {days > 0 && (
            <div className="inline-flex items-center gap-2 text-white/60 text-sm">
              <Clock className="w-4 h-4" />
              <span>
                <span className="text-white font-semibold">{days}</span> days remaining
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
