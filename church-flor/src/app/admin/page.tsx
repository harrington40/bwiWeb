'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Eye, EyeOff, Save, LogOut, AlertTriangle, CheckCircle, Settings, Heart, Target,
  ExternalLink, RefreshCw, Users, Mail, DollarSign, Megaphone, Radio, Plus, Trash2,
  UserCheck, UserX, LayoutDashboard, Bell, X, Globe, MapPin,
} from 'lucide-react';

const ADMIN_PASSWORD = 'florAdmin2026';

// ─────────────────────────────── TYPES ───────────────────────────────
interface Fundraising { enabled: boolean; title: string; goal: number; raised: number; description: string; endDate: string; }
interface Announcement { id: string; title: string; body: string; style: 'info'|'warning'|'success'|'urgent'; enabled: boolean; createdAt: string; }
interface SiteUser { id: string; name: string; email: string; role: string; status: string; createdAt: string; createdBy: string; }
interface Message { id: string; name: string; email: string; subject: string; message: string; read: boolean; createdAt: string; }
interface Donation { id: string; amount: number; currency: string; currencySymbol: string; fund: string; frequency: string; phone?: string; status: string; createdAt: string; }
interface LiveStats { count: number; byCountry: Record<string,number>; }

type Tab = 'dashboard' | 'live' | 'messages' | 'donations' | 'users' | 'announcements' | 'fundraising';

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: 'dashboard',     label: 'Dashboard',     icon: LayoutDashboard },
  { id: 'live',          label: 'Live Viewers',  icon: Radio },
  { id: 'messages',      label: 'Messages',      icon: Mail },
  { id: 'donations',     label: 'Donations',     icon: DollarSign },
  { id: 'users',         label: 'Members',       icon: Users },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
  { id: 'fundraising',   label: 'Fundraising',   icon: Target },
];

const ANN_STYLES = [
  { value: 'info',    label: 'Info (Teal)',       cls: 'bg-teal-100 text-teal-700' },
  { value: 'success', label: 'Success (Green)',   cls: 'bg-green-100 text-green-700' },
  { value: 'warning', label: 'Warning (Amber)',   cls: 'bg-amber-100 text-amber-700' },
  { value: 'urgent',  label: 'Urgent (Red)',      cls: 'bg-red-100 text-red-700' },
];

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
function fmtTime(iso: string) {
  return new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function AdminPage() {
  const [authed, setAuthed]     = useState(false);
  const [password, setPassword] = useState('');
  const [showPw, setShowPw]     = useState(false);
  const [authError, setAuthError] = useState('');
  const [tab, setTab]           = useState<Tab>('dashboard');
  const [toast, setToast]       = useState<{ text: string; ok: boolean } | null>(null);

  // Data states
  const [fundraising, setFundraising]     = useState<Fundraising | null>(null);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [users, setUsers]                 = useState<SiteUser[]>([]);
  const [messages, setMessages]           = useState<Message[]>([]);
  const [donations, setDonations]         = useState<Donation[]>([]);
  const [liveStats, setLiveStats]         = useState<LiveStats>({ count: 0, byCountry: {} });
  const [saving, setSaving]               = useState(false);

  // New announcement form
  const [newAnn, setNewAnn] = useState({ title: '', body: '', style: 'info' as Announcement['style'] });
  // New user form
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'member' });

  useEffect(() => {
    if (sessionStorage.getItem('church_admin_auth') === 'true') setAuthed(true);
  }, []);

  const showToast = (text: string, ok = true) => {
    setToast({ text, ok });
    setTimeout(() => setToast(null), 4000);
  };

  const loadAll = useCallback(async () => {
    const [s, u, m, d, l] = await Promise.allSettled([
      fetch('/api/settings').then(r => r.json()),
      fetch('/api/users').then(r => r.json()),
      fetch('/api/messages').then(r => r.json()),
      fetch('/api/donations').then(r => r.json()),
      fetch('/api/live-stats').then(r => r.json()),
    ]);
    if (s.status === 'fulfilled') {
      setFundraising(s.value.fundraising);
      setAnnouncements(s.value.announcements ?? []);
    }
    if (u.status === 'fulfilled') setUsers(u.value.users ?? []);
    if (m.status === 'fulfilled') setMessages(m.value.messages ?? []);
    if (d.status === 'fulfilled') setDonations(d.value.donations ?? []);
    if (l.status === 'fulfilled') setLiveStats(l.value);
  }, []);

  useEffect(() => {
    if (!authed) return;
    loadAll();
    const t = setInterval(() => fetch('/api/live-stats').then(r => r.json()).then(setLiveStats).catch(() => {}), 15_000);
    return () => clearInterval(t);
  }, [authed, loadAll]);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
      sessionStorage.setItem('church_admin_auth', 'true');
    } else {
      setAuthError('Incorrect password. Please try again.');
    }
  }
  function handleLogout() {
    sessionStorage.removeItem('church_admin_auth');
    setAuthed(false); setPassword(''); setFundraising(null);
  }

  async function api(url: string, body: object) {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    return res.json();
  }

  async function saveFundraising() {
    if (!fundraising) return;
    setSaving(true);
    const d = await api('/api/settings', { fundraising, announcements });
    showToast(d.success ? 'Fundraising saved!' : (d.error ?? 'Error'), !!d.success);
    setSaving(false);
  }

  async function addAnnouncement() {
    if (!newAnn.title.trim() || !newAnn.body.trim()) return showToast('Title and body required', false);
    const d = await api('/api/settings', { action: 'addAnnouncement', ...newAnn });
    if (d.success) { setAnnouncements(prev => [d.announcement, ...prev]); setNewAnn({ title: '', body: '', style: 'info' }); showToast('Announcement added!'); }
    else showToast(d.error ?? 'Error', false);
  }
  async function toggleAnn(id: string) {
    await api('/api/settings', { action: 'toggleAnnouncement', id });
    setAnnouncements(prev => prev.map(a => a.id === id ? { ...a, enabled: !a.enabled } : a));
  }
  async function deleteAnn(id: string) {
    await api('/api/settings', { action: 'deleteAnnouncement', id });
    setAnnouncements(prev => prev.filter(a => a.id !== id));
    showToast('Announcement deleted');
  }

  async function approveUser(id: string) {
    const d = await api('/api/users', { action: 'approve', id });
    if (d.success) { setUsers(prev => prev.map(u => u.id === id ? { ...u, status: 'approved' } : u)); showToast('User approved!'); }
  }
  async function rejectUser(id: string) {
    const d = await api('/api/users', { action: 'reject', id });
    if (d.success) { setUsers(prev => prev.map(u => u.id === id ? { ...u, status: 'rejected' } : u)); showToast('User rejected'); }
  }
  async function deleteUser(id: string) {
    const d = await api('/api/users', { action: 'delete', id });
    if (d.success) { setUsers(prev => prev.filter(u => u.id !== id)); showToast('User removed'); }
  }
  async function createUser() {
    if (!newUser.name.trim() || !newUser.email.trim()) return showToast('Name and email required', false);
    const d = await api('/api/users', { action: 'create', ...newUser });
    if (d.success) { setUsers(prev => [d.user, ...prev]); setNewUser({ name: '', email: '', role: 'member' }); showToast('User created!'); }
    else showToast(d.error ?? 'Error', false);
  }

  async function markRead(id: string) {
    await api('/api/messages', { action: 'markRead', id });
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: true } : m));
  }
  async function deleteMessage(id: string) {
    await api('/api/messages', { action: 'delete', id });
    setMessages(prev => prev.filter(m => m.id !== id));
  }

  // ───────────────────────────── LOGIN SCREEN ──────────────────────────
  if (!authed) return (
    <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 flex items-center justify-center px-4 pt-20">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Settings className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-navy-900">Admin Portal</h1>
          <p className="text-gray-500 text-sm mt-1">Fulfilling Word Int'l Church Management</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Admin Password</label>
            <div className="relative">
              <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                className="input-field pr-11" placeholder="Enter admin password" required autoComplete="current-password" />
              <button type="button" onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors" aria-label="Toggle password">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          {authError && <div className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm"><AlertTriangle className="w-4 h-4" />{authError}</div>}
          <button type="submit" className="btn-primary w-full justify-center text-base">Sign In to Dashboard</button>
        </form>
        <p className="text-center mt-6 text-xs text-gray-400">Default: <code className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 font-mono">florAdmin2026</code></p>
      </div>
    </div>
  );

  if (!fundraising) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-20">
      <div className="flex items-center gap-3 text-gray-500"><RefreshCw className="w-5 h-5 animate-spin" />Loading…</div>
    </div>
  );

  const unread = messages.filter(m => !m.read).length;
  const pending = users.filter(u => u.status === 'pending').length;
  const totalDonated = donations.reduce((s, d) => s + d.amount, 0);
  const pct = fundraising.goal > 0 ? Math.min(Math.round((fundraising.raised / fundraising.goal) * 100), 100) : 0;

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-20 right-4 z-50 flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold shadow-xl border
          ${toast.ok ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
          <CheckCircle className="w-4 h-4 flex-shrink-0" />{toast.text}
        </div>
      )}

      {/* Top bar */}
      <div className="bg-navy-900 border-b border-white/10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
            <Settings className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-serif font-bold text-sm hidden sm:block">Fulfilling Word Int'l Church Admin</span>
        </div>
        <div className="flex items-center gap-4">
          {unread > 0 && <div className="relative"><Mail className="w-5 h-5 text-white/60" /><span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{unread}</span></div>}
          {pending > 0 && <div className="relative"><Users className="w-5 h-5 text-white/60" /><span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{pending}</span></div>}
          <Link href="/" target="_blank" className="text-white/40 hover:text-teal-400 transition-colors"><ExternalLink className="w-4 h-4" /></Link>
          <button onClick={handleLogout} className="flex items-center gap-1.5 text-white/50 hover:text-white text-xs transition-colors"><LogOut className="w-4 h-4" />Sign Out</button>
        </div>
      </div>

      <div className="flex h-[calc(100vh-64px)]">
        {/* Sidebar */}
        <nav className="w-52 bg-white border-r border-gray-100 flex-shrink-0 py-4 hidden md:flex flex-col">
          {TABS.map(t => {
            const Icon = t.icon;
            const badge = t.id === 'messages' ? unread : t.id === 'users' ? pending : 0;
            return (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`w-full flex items-center gap-3 px-5 py-3 text-sm font-medium transition-colors text-left
                  ${tab === t.id ? 'bg-teal-50 text-teal-700 border-r-2 border-teal-500' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}>
                <Icon className="w-4 h-4 flex-shrink-0" />{t.label}
                {badge > 0 && <span className="ml-auto bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{badge}</span>}
              </button>
            );
          })}
          <div className="mt-auto px-5 py-4 text-xs text-gray-300">Fulfilling Word Int'l Church v1.0</div>
        </nav>

        {/* Mobile tab bar */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex z-40">
          {TABS.slice(0, 6).map(t => {
            const Icon = t.icon;
            return (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`flex-1 flex flex-col items-center py-2 text-[10px] font-medium transition-colors
                  ${tab === t.id ? 'text-teal-600' : 'text-gray-400'}`}>
                <Icon className="w-4 h-4 mb-0.5" />{t.label.split(' ')[0]}
              </button>
            );
          })}
        </div>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-4 py-8 pb-24 md:pb-8">

            {/* ─── DASHBOARD ─── */}
            {tab === 'dashboard' && (
              <div className="space-y-6">
                <h1 className="font-serif text-2xl font-bold text-navy-900">Dashboard</h1>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Live Viewers', value: liveStats.count, icon: Radio, color: 'bg-teal-500', sub: 'watching now' },
                    { label: 'Unread Messages', value: unread, icon: Mail, color: 'bg-blue-500', sub: 'in inbox' },
                    { label: 'Pending Members', value: pending, icon: Users, color: 'bg-amber-500', sub: 'awaiting approval' },
                    { label: 'Donations Recorded', value: donations.length, icon: DollarSign, color: 'bg-green-500', sub: 'total transactions' },
                  ].map(stat => {
                    const Icon = stat.icon;
                    return (
                      <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <div className={`${stat.color} w-10 h-10 rounded-xl flex items-center justify-center mb-3`}><Icon className="w-5 h-5 text-white" /></div>
                        <div className="text-3xl font-bold font-serif text-navy-900">{stat.value}</div>
                        <div className="text-xs text-gray-400 mt-1">{stat.sub}</div>
                        <div className="text-sm font-semibold text-gray-700 mt-0.5">{stat.label}</div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h2 className="font-semibold text-navy-900 mb-4">Quick Actions</h2>
                  <div className="flex flex-wrap gap-3">
                    <button onClick={() => setTab('announcements')} className="inline-flex items-center gap-2 bg-teal-50 hover:bg-teal-100 text-teal-700 text-sm font-semibold px-4 py-2 rounded-xl transition-colors"><Bell className="w-4 h-4" />New Announcement</button>
                    <button onClick={() => setTab('users')} className="inline-flex items-center gap-2 bg-amber-50 hover:bg-amber-100 text-amber-700 text-sm font-semibold px-4 py-2 rounded-xl transition-colors"><UserCheck className="w-4 h-4" />Approve Members ({pending})</button>
                    <button onClick={() => setTab('messages')} className="inline-flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-2 rounded-xl transition-colors"><Mail className="w-4 h-4" />View Messages ({unread} new)</button>
                    <button onClick={() => setTab('live')} className="inline-flex items-center gap-2 bg-green-50 hover:bg-green-100 text-green-700 text-sm font-semibold px-4 py-2 rounded-xl transition-colors"><Radio className="w-4 h-4" />Live Stats</button>
                  </div>
                </div>

                {announcements.filter(a => a.enabled).length > 0 && (
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h2 className="font-semibold text-navy-900 mb-3">Active Announcements</h2>
                    <div className="space-y-2">
                      {announcements.filter(a => a.enabled).map(a => (
                        <div key={a.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse flex-shrink-0" />
                          <span className="font-semibold text-sm text-navy-900">{a.title}</span>
                          <span className="text-gray-400 text-xs ml-auto">{fmtDate(a.createdAt)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ─── LIVE VIEWERS ─── */}
            {tab === 'live' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="font-serif text-2xl font-bold text-navy-900">Live Broadcast Viewers</h1>
                  <button onClick={() => fetch('/api/live-stats').then(r => r.json()).then(setLiveStats)} className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium hover:text-teal-800 transition-colors"><RefreshCw className="w-4 h-4" />Refresh</button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-navy-900 rounded-2xl p-6 text-center">
                    <Radio className="w-8 h-8 text-teal-400 mx-auto mb-3" />
                    <div className="text-5xl font-bold font-serif text-white mb-1">{liveStats.count}</div>
                    <div className="text-white/50 text-sm uppercase tracking-wide">Viewers Online Now</div>
                    <div className="mt-3 flex items-center justify-center gap-2 text-xs text-teal-400">
                      <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />Auto-refreshes every 15s
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h3 className="font-semibold text-navy-900 mb-4 flex items-center gap-2"><Globe className="w-4 h-4 text-teal-500" />By Country</h3>
                    {Object.entries(liveStats.byCountry).length === 0
                      ? <p className="text-gray-400 text-sm">No viewers currently</p>
                      : <div className="space-y-2">
                          {Object.entries(liveStats.byCountry).sort((a,b) => b[1]-a[1]).map(([country, count]) => (
                            <div key={country} className="flex items-center justify-between">
                              <span className="flex items-center gap-2 text-sm text-gray-700"><MapPin className="w-3.5 h-3.5 text-gray-400" />{country}</span>
                              <span className="bg-teal-100 text-teal-700 font-semibold text-xs px-2.5 py-1 rounded-full">{count}</span>
                            </div>
                          ))}
                        </div>
                    }
                  </div>
                </div>
                <p className="text-gray-400 text-xs">Viewer count updates when users visit the Live Stream page. Location is approximate (IP-based). Count resets on server restart.</p>
              </div>
            )}

            {/* ─── MESSAGES ─── */}
            {tab === 'messages' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h1 className="font-serif text-2xl font-bold text-navy-900">Messages Inbox</h1>
                  <span className="text-sm text-gray-400">{messages.length} total · {unread} unread</span>
                </div>
                {messages.length === 0
                  ? <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-gray-400"><Mail className="w-10 h-10 mx-auto mb-3 opacity-30" /><p>No messages yet.</p></div>
                  : <div className="space-y-3">
                      {messages.map(msg => (
                        <div key={msg.id} className={`bg-white rounded-2xl border shadow-sm p-5 ${!msg.read ? 'border-teal-200 bg-teal-50/30' : 'border-gray-100'}`}>
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div>
                              {!msg.read && <span className="inline-block w-2 h-2 bg-teal-500 rounded-full mr-2 align-middle" />}
                              <span className="font-bold text-navy-900 text-sm">{msg.name}</span>
                              <span className="text-gray-400 text-xs ml-2">·</span>
                              <a href={`mailto:${msg.email}`} className="text-teal-600 text-xs ml-2 hover:underline">{msg.email}</a>
                            </div>
                            <span className="text-gray-400 text-xs flex-shrink-0">{fmtTime(msg.createdAt)}</span>
                          </div>
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{msg.subject}</p>
                          <p className="text-gray-600 text-sm leading-relaxed">{msg.message}</p>
                          <div className="flex gap-3 mt-3">
                            {!msg.read && <button onClick={() => markRead(msg.id)} className="text-xs text-teal-600 hover:underline font-medium">Mark as Read</button>}
                            <a href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject)}`} className="text-xs text-blue-600 hover:underline font-medium">Reply by Email</a>
                            <button onClick={() => deleteMessage(msg.id)} className="text-xs text-red-500 hover:underline font-medium ml-auto">Delete</button>
                          </div>
                        </div>
                      ))}
                    </div>
                }
              </div>
            )}

            {/* ─── DONATIONS ─── */}
            {tab === 'donations' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h1 className="font-serif text-2xl font-bold text-navy-900">Donations</h1>
                  <span className="text-sm text-gray-400">{donations.length} records</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {['General Fund (Where Most Needed)', 'Building Fund', 'Missions & Outreach'].map(fund => {
                    const total = donations.filter(d => d.fund === fund).reduce((s, d) => s + d.amount, 0);
                    return (
                      <div key={fund} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                        <div className="text-xs text-gray-400 uppercase tracking-wide mb-1 truncate">{fund.replace(' (Where Most Needed)', '')}</div>
                        <div className="text-2xl font-bold font-serif text-navy-900">{total.toLocaleString()}</div>
                        <div className="text-xs text-gray-400">total amount</div>
                      </div>
                    );
                  })}
                </div>
                {donations.length === 0
                  ? <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-gray-400"><DollarSign className="w-10 h-10 mx-auto mb-3 opacity-30" /><p>No donations recorded yet.</p></div>
                  : <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50 border-b border-gray-100">
                          <tr>{['Date','Phone','Amount','Fund','Frequency','Status'].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>)}</tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {donations.map(d => (
                            <tr key={d.id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-4 py-3 text-gray-500 text-xs whitespace-nowrap">{fmtDate(d.createdAt)}</td>
                              <td className="px-4 py-3 text-gray-700">{d.phone || '—'}</td>
                              <td className="px-4 py-3 font-bold text-teal-700">{d.currencySymbol}{d.amount.toLocaleString()} {d.currency}</td>
                              <td className="px-4 py-3 text-gray-600 text-xs">{d.fund}</td>
                              <td className="px-4 py-3 text-gray-500 text-xs">{d.frequency}</td>
                              <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${d.status === 'initiated' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>{d.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 text-sm font-semibold text-gray-700">
                        Total recorded: <span className="text-teal-700">{totalDonated.toLocaleString()} (mixed currencies)</span>
                      </div>
                    </div>
                }
              </div>
            )}

            {/* ─── MEMBERS / USERS ─── */}
            {tab === 'users' && (
              <div className="space-y-6">
                <h1 className="font-serif text-2xl font-bold text-navy-900">Member Management</h1>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h2 className="font-semibold text-navy-900 mb-4 flex items-center gap-2"><Plus className="w-4 h-4 text-teal-500" />Create New Account</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input type="text" placeholder="Full name" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} className="input-field" />
                    <input type="email" placeholder="Email address" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} className="input-field" />
                    <select value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})} className="input-field">
                      <option value="member">Member</option>
                      <option value="leader">Ministry Leader</option>
                      <option value="deacon">Deacon</option>
                      <option value="elder">Elder</option>
                    </select>
                  </div>
                  <button onClick={createUser} className="mt-4 inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors">
                    <Plus className="w-4 h-4" />Create Account (Pre-approved)
                  </button>
                </div>

                {users.filter(u => u.status === 'pending').length > 0 && (
                  <div className="bg-amber-50 rounded-2xl border border-amber-200 p-6">
                    <h2 className="font-semibold text-amber-800 mb-4 flex items-center gap-2"><AlertTriangle className="w-4 h-4" />Pending Approvals ({users.filter(u => u.status === 'pending').length})</h2>
                    <div className="space-y-3">
                      {users.filter(u => u.status === 'pending').map(u => (
                        <div key={u.id} className="flex items-center justify-between bg-white rounded-xl p-4 border border-amber-100">
                          <div>
                            <p className="font-semibold text-navy-900 text-sm">{u.name}</p>
                            <p className="text-gray-500 text-xs">{u.email} · Registered {fmtDate(u.createdAt)}</p>
                          </div>
                          <div className="flex gap-2">
                            <button onClick={() => approveUser(u.id)} className="inline-flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"><UserCheck className="w-3.5 h-3.5" />Approve</button>
                            <button onClick={() => rejectUser(u.id)} className="inline-flex items-center gap-1.5 bg-red-100 hover:bg-red-200 text-red-700 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"><UserX className="w-3.5 h-3.5" />Reject</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="font-semibold text-navy-900">All Members ({users.length})</h2>
                  </div>
                  {users.length === 0
                    ? <div className="p-12 text-center text-gray-400"><Users className="w-10 h-10 mx-auto mb-3 opacity-30" /><p>No members registered yet.</p></div>
                    : <table className="w-full text-sm">
                        <thead className="bg-gray-50 border-b border-gray-100">
                          <tr>{['Name','Email','Role','Status','Created','Actions'].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>)}</tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {users.map(u => (
                            <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-4 py-3 font-semibold text-navy-900">{u.name}</td>
                              <td className="px-4 py-3 text-gray-500 text-xs">{u.email}</td>
                              <td className="px-4 py-3 text-gray-500 text-xs capitalize">{u.role}</td>
                              <td className="px-4 py-3">
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold
                                  ${u.status === 'approved' ? 'bg-green-100 text-green-700'
                                  : u.status === 'pending' ? 'bg-amber-100 text-amber-700'
                                  : 'bg-red-100 text-red-700'}`}>{u.status}</span>
                              </td>
                              <td className="px-4 py-3 text-gray-400 text-xs">{fmtDate(u.createdAt)}</td>
                              <td className="px-4 py-3">
                                <div className="flex gap-2">
                                  {u.status === 'pending' && <button onClick={() => approveUser(u.id)} className="text-green-600 hover:text-green-800 text-xs font-medium transition-colors">Approve</button>}
                                  <button onClick={() => deleteUser(u.id)} className="text-red-500 hover:text-red-700 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                  }
                </div>
              </div>
            )}

            {/* ─── ANNOUNCEMENTS ─── */}
            {tab === 'announcements' && (
              <div className="space-y-6">
                <h1 className="font-serif text-2xl font-bold text-navy-900">Announcements</h1>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h2 className="font-semibold text-navy-900 mb-4 flex items-center gap-2"><Plus className="w-4 h-4 text-teal-500" />New Announcement</h2>
                  <div className="space-y-3">
                    <input type="text" placeholder="Announcement title" value={newAnn.title} onChange={e => setNewAnn({...newAnn, title: e.target.value})} className="input-field" />
                    <textarea rows={3} placeholder="Announcement body text" value={newAnn.body} onChange={e => setNewAnn({...newAnn, body: e.target.value})} className="input-field resize-none" />
                    <div className="flex gap-3 flex-wrap">
                      {ANN_STYLES.map(s => (
                        <button key={s.value} onClick={() => setNewAnn({...newAnn, style: s.value as Announcement['style']})}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border-2 transition-all ${newAnn.style === s.value ? `${s.cls} border-current` : 'bg-gray-50 text-gray-500 border-transparent hover:border-gray-200'}`}>
                          {s.label}
                        </button>
                      ))}
                    </div>
                    <button onClick={addAnnouncement} className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors">
                      <Megaphone className="w-4 h-4" />Post Announcement
                    </button>
                  </div>
                </div>

                {announcements.length === 0
                  ? <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-gray-400"><Bell className="w-10 h-10 mx-auto mb-3 opacity-30" /><p>No announcements yet.</p></div>
                  : <div className="space-y-3">
                      {announcements.map(ann => {
                        const sty = ANN_STYLES.find(s => s.value === ann.style) ?? ANN_STYLES[0];
                        return (
                          <div key={ann.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${sty.cls}`}>{ann.style.toUpperCase()}</span>
                                <span className="font-bold text-navy-900 text-sm">{ann.title}</span>
                              </div>
                              <p className="text-gray-500 text-sm leading-relaxed">{ann.body}</p>
                              <p className="text-gray-300 text-xs mt-2">{fmtDate(ann.createdAt)}</p>
                            </div>
                            <div className="flex items-center gap-3 flex-shrink-0">
                              <div className="flex items-center gap-1.5">
                                <span className={`text-xs font-bold ${ann.enabled ? 'text-teal-600' : 'text-gray-400'}`}>{ann.enabled ? 'ON' : 'OFF'}</span>
                                <button onClick={() => toggleAnn(ann.id)} aria-label="Toggle announcement"
                                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${ann.enabled ? 'bg-teal-500' : 'bg-gray-300'}`}>
                                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${ann.enabled ? 'translate-x-6' : 'translate-x-1'}`} />
                                </button>
                              </div>
                              <button onClick={() => deleteAnn(ann.id)} className="text-red-400 hover:text-red-600 transition-colors"><X className="w-4 h-4" /></button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                }
                <p className="text-gray-400 text-xs">Toggle ON to display on the website. Toggle OFF to hide without deleting.</p>
              </div>
            )}

            {/* ─── FUNDRAISING ─── */}
            {tab === 'fundraising' && (
              <div className="space-y-6">
                <h1 className="font-serif text-2xl font-bold text-navy-900">Fundraising Campaign</h1>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center"><Target className="w-5 h-5 text-teal-600" /></div>
                      <div>
                        <h2 className="font-serif font-bold text-navy-900 text-lg">Goal Thermometer</h2>
                        <p className="text-gray-400 text-xs">Displays on the home page when enabled</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-bold uppercase ${fundraising.enabled ? 'text-teal-600' : 'text-gray-400'}`}>{fundraising.enabled ? 'ON' : 'OFF'}</span>
                      <button onClick={() => setFundraising({...fundraising, enabled: !fundraising.enabled})} aria-label="Toggle fundraising"
                        className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors ${fundraising.enabled ? 'bg-teal-500' : 'bg-gray-300'}`}>
                        <span className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-md transition-transform ${fundraising.enabled ? 'translate-x-9' : 'translate-x-1'}`} />
                      </button>
                    </div>
                  </div>

                  <div className="p-6 space-y-5">
                    <div className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border ${fundraising.enabled ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-100 text-gray-500 border-gray-200'}`}>
                      <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${fundraising.enabled ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                      {fundraising.enabled ? '✓ Thermometer is LIVE on the home page' : 'Thermometer is hidden from the home page'}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Campaign Title</label>
                        <input type="text" value={fundraising.title} onChange={e => setFundraising({...fundraising, title: e.target.value})} className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Goal Amount ($)</label>
                        <input type="number" value={fundraising.goal} onChange={e => setFundraising({...fundraising, goal: Math.max(0, Number(e.target.value))})} className="input-field" min={0} step={500} />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Amount Raised ($)</label>
                        <input type="number" value={fundraising.raised} onChange={e => setFundraising({...fundraising, raised: Math.max(0, Number(e.target.value))})} className="input-field" min={0} step={100} />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Campaign End Date</label>
                        <input type="date" value={fundraising.endDate} onChange={e => setFundraising({...fundraising, endDate: e.target.value})} className="input-field" />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
                        <textarea rows={3} value={fundraising.description} onChange={e => setFundraising({...fundraising, description: e.target.value})} className="input-field resize-none" />
                      </div>
                    </div>

                    <div className="bg-navy-950 rounded-2xl p-5">
                      <p className="text-teal-400 text-xs uppercase font-bold tracking-widest mb-3">Preview</p>
                      <div className="h-6 bg-white/10 rounded-full overflow-hidden border border-white/10">
                        <div className="h-full rounded-full bg-gradient-to-r from-teal-400 to-teal-300 transition-all duration-700" style={{ width: `${pct}%` }} />
                      </div>
                      <p className="text-right text-teal-400 text-xs font-bold mt-1">{pct}% — ${fundraising.raised.toLocaleString()} of ${fundraising.goal.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                    <button onClick={saveFundraising} disabled={saving}
                      className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 disabled:opacity-60 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors">
                      {saving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                      {saving ? 'Saving…' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>

      {/* Suppress unused import warnings */}
      <div className="hidden"><Heart className="w-0 h-0" /></div>
    </div>
  );
}
