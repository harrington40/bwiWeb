'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, Lock, LogOut, Download, Play, FileText, Video, Music, Eye, ChevronRight } from 'lucide-react';

interface Member {
  id: string;
  name: string;
  email: string;
  role: string;
}

const MATERIALS = [
  {
    category: 'Bible Study Series',
    items: [
      { title: 'Romans: The Gospel Unfolded — Full Study Guide', type: 'PDF', icon: FileText, size: '2.4 MB', week: 'Series 1' },
      { title: 'Hebrews: The Better Way — Workbook', type: 'PDF', icon: FileText, size: '1.8 MB', week: 'Series 2' },
      { title: 'Psalms of Ascent — Devotional Notes', type: 'PDF', icon: FileText, size: '1.1 MB', week: 'Series 3' },
    ],
  },
  {
    category: 'Discipleship Videos',
    items: [
      { title: 'Prayer & Fasting — A Practical Guide', type: 'Video', icon: Video, size: '45 min', week: 'Module 1' },
      { title: 'Understanding Spiritual Gifts', type: 'Video', icon: Video, size: '38 min', week: 'Module 2' },
      { title: 'Financial Stewardship as a Christian', type: 'Video', icon: Video, size: '52 min', week: 'Module 3' },
    ],
  },
  {
    category: 'Worship Resources',
    items: [
      { title: 'Easter 2026 — Chord Charts & Lead Sheets', type: 'Download', icon: Music, size: '3.2 MB', week: 'Worship' },
      { title: 'Sunday Service Liturgy Pack', type: 'Download', icon: Download, size: '890 KB', week: 'Worship' },
    ],
  },
  {
    category: 'Sermon Archives',
    items: [
      { title: 'Walking in Faith — Pastor James Flor', type: 'Watch', icon: Play, size: '42 min', week: 'Mar 24' },
      { title: 'The Power of Prayer — Pastor James Flor', type: 'Watch', icon: Play, size: '38 min', week: 'Mar 17' },
      { title: 'Grace and Truth — Pastor Sarah Flor', type: 'Watch', icon: Play, size: '45 min', week: 'Mar 10' },
    ],
  },
];

export default function EducationPage() {
  const [member, setMember] = useState<Member | null>(null);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem('church_member');
    if (stored) {
      try { setMember(JSON.parse(stored)); } catch { /* ignore */ }
    }
    setChecking(false);
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Login failed.');
      } else {
        const m: Member = { id: data.user.id, name: data.user.name, email: data.user.email, role: data.user.role };
        sessionStorage.setItem('church_member', JSON.stringify(m));
        setMember(m);
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    sessionStorage.removeItem('church_member');
    setMember(null);
    setEmail('');
  }

  if (checking) return null;

  if (!member) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 flex items-center justify-center px-4 pt-20">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-teal-600" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-navy-900">Members Area</h1>
            <p className="text-gray-500 text-sm mt-2 leading-relaxed">
              This area is for Fulfilling Word Int'l Church members only. Enter your email address to access education materials.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Member Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="your@email.com"
                required
                autoComplete="email"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center text-base disabled:opacity-50"
            >
              {loading ? 'Checking…' : 'Access Materials'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-100 text-center space-y-2">
            <p className="text-gray-500 text-sm">Not a registered member yet?</p>
            <Link href="/register" className="text-teal-600 font-semibold hover:underline text-sm">
              Request membership access →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Header */}
      <section className="bg-gradient-to-br from-navy-950 to-navy-800 px-4 py-14">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              Members Education Portal
            </div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-white">Education Materials</h1>
            <p className="text-white/60 mt-2 text-sm">Welcome back, <span className="text-teal-300 font-semibold">{member.name}</span></p>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors self-start md:self-auto"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </section>

      {/* Materials grid */}
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-10">
        {MATERIALS.map((section) => (
          <div key={section.category}>
            <h2 className="font-serif text-xl font-bold text-navy-900 mb-5 flex items-center gap-2">
              <span className="w-1 h-6 bg-teal-500 rounded-full inline-block" />
              {section.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-5 flex gap-4">
                    <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-teal-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-navy-900 text-sm leading-snug mb-1">{item.title}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <span className="bg-teal-50 text-teal-600 font-semibold px-2 py-0.5 rounded-full">{item.type}</span>
                        <span>{item.size}</span>
                        <span>·</span>
                        <span>{item.week}</span>
                      </div>
                      <button className="mt-3 inline-flex items-center gap-1 text-teal-600 text-xs font-semibold hover:text-teal-800 transition-colors">
                        {item.type === 'Watch' ? <Play className="w-3 h-3" /> : item.type === 'Video' ? <Eye className="w-3 h-3" /> : <Download className="w-3 h-3" />}
                        {item.type === 'Watch' ? 'Watch Now' : item.type === 'Video' ? 'View' : 'Download'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div className="text-center pt-4">
          <Link href="/" className="text-gray-400 hover:text-teal-600 text-sm transition-colors inline-flex items-center gap-1">
            <ChevronRight className="w-3.5 h-3.5 rotate-180" />Back to homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
