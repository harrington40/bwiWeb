'use client';

import { useEffect, useState } from 'react';
import { X, AlertTriangle, CheckCircle, Info, Megaphone } from 'lucide-react';

interface Announcement {
  id: string;
  title: string;
  body: string;
  style: 'info' | 'warning' | 'success' | 'urgent';
  enabled: boolean;
  createdAt: string;
}

const STYLE_MAP = {
  info: {
    bg: 'bg-teal-700',
    border: 'border-teal-500',
    icon: Info,
    badge: 'bg-teal-500',
  },
  warning: {
    bg: 'bg-amber-700',
    border: 'border-amber-500',
    icon: AlertTriangle,
    badge: 'bg-amber-500',
  },
  success: {
    bg: 'bg-green-700',
    border: 'border-green-500',
    icon: CheckCircle,
    badge: 'bg-green-500',
  },
  urgent: {
    bg: 'bg-red-700',
    border: 'border-red-500',
    icon: Megaphone,
    badge: 'bg-red-500',
  },
};

export default function AnnouncementsBanner() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => r.json())
      .then((s) => {
        const active = (s.announcements ?? []).filter((a: Announcement) => a.enabled);
        setAnnouncements(active);
      })
      .catch(() => {});
  }, []);

  const visible = announcements.filter((a) => !dismissed.has(a.id));
  if (visible.length === 0) return null;

  return (
    <div className="flex flex-col-reverse">
      {visible.map((ann) => {
        const s = STYLE_MAP[ann.style] ?? STYLE_MAP.info;
        const Icon = s.icon;
        return (
          <div
            key={ann.id}
            className={`${s.bg} border-b ${s.border} text-white px-4 py-3`}
          >
            <div className="max-w-7xl mx-auto flex items-start gap-3">
              <div className={`${s.badge} rounded-full p-1.5 flex-shrink-0 mt-0.5`}>
                <Icon className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="font-bold text-sm mr-2">{ann.title}</span>
                <span className="text-white/85 text-sm leading-relaxed">{ann.body}</span>
              </div>
              <button
                onClick={() => setDismissed((prev) => new Set(Array.from(prev).concat(ann.id)))}
                aria-label="Dismiss announcement"
                className="flex-shrink-0 text-white/60 hover:text-white transition-colors ml-2"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
