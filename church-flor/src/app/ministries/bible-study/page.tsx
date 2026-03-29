import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BookOpen,
  Calendar,
  Clock,
  MapPin,
  Users,
  Download,
  ArrowRight,
  ChevronRight,
  Star,
  MessageCircle,
  Bookmark,
  Video,
  FileText,
  CheckCircle2,
  Mail,
  Phone,
  Quote,
} from 'lucide-react';

export const metadata: Metadata = {
  title: "Bible Study | Fulfilling Word Int'l Church",
  description:
    'Join our weekly verse-by-verse Bible Study every Wednesday at 7 PM. Open to all levels — explore Scripture in community.',
};

/* ─────────────────────────────── DATA ─────────────────────────────── */

const teacher = {
  initials: 'DO',
  name: 'Pastor David Osei',
  title: 'Director of Biblical Education',
  credentials: 'M.Div. · Asbury Theological Seminary',
  years: '14 years in ministry',
  bio: 'Pastor David has a deep passion for making Scripture accessible to everyone. With a background in systematic theology and cross-cultural ministry, he equips the congregation to read the Bible not just devotionally, but with clarity and depth. His verse-by-verse approach has transformed how hundreds of members understand God\'s Word.',
  email: 'david.osei@florchurch.org',
  phone: '+1 (555) 203-4401',
};

const currentSeries = {
  title: 'Romans: The Gospel Unfolded',
  scripture: 'Romans 1–16',
  description:
    "Paul's letter to the Romans is the most comprehensive statement of the Christian faith ever written. Over 24 weeks we are working through every verse, discovering God's plan of salvation, sanctification, and sovereignty.",
  week: 8,
  totalWeeks: 24,
  startDate: 'January 15, 2026',
  endDate: 'July 8, 2026',
  currentPassage: 'Romans 8:1–17 — Life in the Spirit',
};

const schedule = [
  { icon: Calendar, label: 'Day & Time', value: 'Every Wednesday', sub: '7:00 PM – 8:30 PM' },
  { icon: MapPin, label: 'Location', value: 'Fellowship Hall', sub: 'Room 201 · 123 Grace Avenue' },
  { icon: Video, label: 'Virtual Option', value: 'Zoom Available', sub: 'Link sent after registration' },
  { icon: Users, label: 'Group Size', value: 'Open Enrollment', sub: 'Typically 20–35 attendees' },
];

const whatToExpect = [
  {
    icon: BookOpen,
    color: 'bg-blue-100 text-blue-600',
    title: 'Verse-by-Verse Teaching',
    desc: '45-minute expository message unpacking the passage in its historical, literary, and theological context.',
  },
  {
    icon: MessageCircle,
    color: 'bg-purple-100 text-purple-600',
    title: 'Small Group Discussion',
    desc: 'Break into smaller groups to wrestle with application questions and share what God is doing in your life.',
  },
  {
    icon: Star,
    color: 'bg-teal-100 text-teal-600',
    title: 'Prayer & Intercession',
    desc: 'Close every session with corporate prayer — for one another, the church, and the world around us.',
  },
  {
    icon: FileText,
    color: 'bg-green-100 text-green-600',
    title: 'Take-Home Notes',
    desc: 'Printed and digital study guides with discussion questions, cross-references, and a weekly reading plan.',
  },
];

const upcomingSessions = [
  {
    date: 'Apr 2',
    passage: 'Romans 8:18–39',
    topic: 'Future Glory & God\'s Unbreakable Love',
    leader: 'Pastor David Osei',
    status: 'next',
  },
  {
    date: 'Apr 9',
    passage: 'Romans 9:1–29',
    topic: 'Israel, Election & God\'s Sovereignty',
    leader: 'Elder Samuel Kwame',
    status: 'upcoming',
  },
  {
    date: 'Apr 16',
    passage: 'Romans 9:30–10:21',
    topic: 'Israel\'s Stumbling & the Gospel Call',
    leader: 'Pastor David Osei',
    status: 'upcoming',
  },
  {
    date: 'Apr 23',
    passage: 'Romans 11:1–36',
    topic: 'The Mystery of Israel\'s Salvation',
    leader: 'Deacon Grace Mensah',
    status: 'upcoming',
  },
  {
    date: 'Apr 30',
    passage: 'Romans 12:1–21',
    topic: 'Living Sacrifices: The Transformed Life',
    leader: 'Pastor David Osei',
    status: 'upcoming',
  },
];

const resources = [
  { icon: FileText, label: 'Study Guide — Romans 8', sub: 'PDF · 4 pages', href: '#' },
  { icon: Bookmark, label: 'Romans Reading Plan', sub: 'PDF · 2 pages', href: '#' },
  { icon: Download, label: 'Full Series Outline', sub: 'PDF · 12 pages', href: '#' },
  { icon: Video, label: 'Session Recording Archive', sub: 'Members portal', href: '#' },
];

const testimonials = [
  {
    name: 'Abena Asante',
    role: 'Member since 2019',
    initials: 'AA',
    color: 'bg-pink-500',
    quote:
      "I had never really studied the Bible systematically before joining this group. Pastor David's teaching style made Romans feel alive and relevant. My faith has genuinely deepened.",
  },
  {
    name: 'Michael Boateng',
    role: 'New believer',
    initials: 'MB',
    color: 'bg-sky-500',
    quote:
      "Coming in as a new Christian, I was nervous I wouldn't keep up. Everyone was so welcoming. The discussion time is my favourite part — real conversations about real life.",
  },
  {
    name: 'Joyce Frimpong',
    role: 'Member since 2021',
    initials: 'JF',
    color: 'bg-emerald-500',
    quote:
      "The take-home study guides alone are worth showing up for. I use them for my personal devotions all week. This ministry has completely changed how I read Scripture.",
  },
];

/* ─────────────────────────────── PAGE ─────────────────────────────── */

export default function BibleStudyPage() {
  const progressPct = Math.round((currentSeries.week / currentSeries.totalWeeks) * 100);

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[60vh] flex items-end pb-16 pt-36 px-4 bg-gradient-to-br from-navy-950 via-blue-950 to-navy-900 overflow-hidden">
        {/* Cross watermark */}
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[30rem] leading-none flex items-center justify-center select-none pointer-events-none">
          ✝
        </div>
        {/* Glow blobs */}
        <div className="absolute top-20 right-16 w-80 h-80 bg-blue-500 rounded-full blur-3xl opacity-10 pointer-events-none" />
        <div className="absolute bottom-10 left-20 w-60 h-60 bg-teal-400 rounded-full blur-3xl opacity-10 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto w-full">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-white/50 text-sm mb-6">
            <Link href="/ministries" className="hover:text-teal-300 transition-colors">
              Ministries
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white/80">Bible Study</span>
          </nav>

          <span className="text-teal-400 font-semibold text-sm uppercase tracking-widest mb-3 block">
            Every Wednesday · 7:00 PM
          </span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight">
            Bible Study
          </h1>
          <p className="text-white/70 text-xl mt-5 max-w-2xl leading-relaxed">
            Verse-by-verse exploration of God&apos;s Word in a warm, welcoming community.
            All levels — from first-time readers to seasoned students — are welcome.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Link href="#join" className="btn-primary text-base px-7 py-3.5">
              Join Bible Study
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="#schedule" className="btn-outline text-base px-7 py-3.5">
              View Schedule
            </Link>
          </div>
        </div>
      </section>

      {/* ── QUICK INFO STRIP ── */}
      <section className="bg-blue-600 py-6 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {schedule.map((item) => (
            <div key={item.label} className="flex items-start gap-3 text-white">
              <div className="bg-white/20 p-2 rounded-lg mt-0.5">
                <item.icon className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs text-blue-200 uppercase tracking-wide">{item.label}</div>
                <div className="font-semibold text-sm leading-tight">{item.value}</div>
                <div className="text-blue-200 text-xs">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── LEAD TEACHER ── */}
      <section className="section-pad px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">
              Meet Your Teacher
            </span>
            <h2 className="section-heading">
              Led by <span className="text-gradient">Passionate Educators</span>
            </h2>
          </div>

          <div className="card p-0 overflow-hidden max-w-3xl mx-auto">
            {/* Top accent bar */}
            <div className="h-2 bg-gradient-to-r from-blue-500 via-blue-600 to-navy-800" />

            <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
              {/* Avatar */}
              <div className="flex-shrink-0 flex flex-col items-center gap-3">
                {/* Avatar circle with initials */}
                <div
                  className="w-28 h-28 rounded-full flex items-center justify-center text-white text-3xl font-bold font-serif shadow-xl ring-4 ring-blue-100"
                  style={{ background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #1e3a8a 100%)' }}
                >
                  {teacher.initials}
                </div>
                {/* Contact icons */}
                <div className="flex gap-2">
                  <a
                    href={`mailto:${teacher.email}`}
                    className="bg-blue-50 hover:bg-blue-100 text-blue-600 p-2 rounded-lg transition-colors"
                    title={teacher.email}
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <a
                    href={`tel:${teacher.phone}`}
                    className="bg-blue-50 hover:bg-blue-100 text-blue-600 p-2 rounded-lg transition-colors"
                    title={teacher.phone}
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Bio */}
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-2xl font-bold text-navy-900">{teacher.name}</h3>
                <p className="text-blue-600 font-semibold mt-1">{teacher.title}</p>
                <div className="flex flex-wrap gap-3 mt-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1.5 rounded-full">
                    <Star className="w-3 h-3" />
                    {teacher.credentials}
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-navy-50 text-navy-700 text-xs font-medium px-3 py-1.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" />
                    {teacher.years}
                  </span>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">{teacher.bio}</p>

                {/* Contact line */}
                <div className="mt-5 pt-5 border-t border-gray-100 flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-blue-400" />
                    {teacher.email}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-blue-400" />
                    {teacher.phone}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CURRENT SERIES ── */}
      <section className="bg-navy-950 py-20 px-4 overflow-hidden relative">
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[25rem] leading-none flex items-center justify-center select-none pointer-events-none">
          ✝
        </div>
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-teal-400 font-semibold text-sm uppercase tracking-widest mb-3 block">
              Now Studying
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white leading-tight">
              {currentSeries.title}
            </h2>
            <p className="text-white/60 text-lg mt-3">{currentSeries.scripture}</p>
          </div>

          {/* Series card */}
          <div className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-10 max-w-3xl mx-auto">
            <p className="text-white/80 leading-relaxed mb-8 text-base">{currentSeries.description}</p>

            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-white/60 mb-2">
                <span>Series Progress</span>
                <span className="text-teal-400 font-semibold">
                  Week {currentSeries.week} of {currentSeries.totalWeeks}
                </span>
              </div>
              <div className="h-2.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-teal-400 to-teal-500 rounded-full transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-white/40 mt-1.5">
                <span>{currentSeries.startDate}</span>
                <span>{currentSeries.endDate}</span>
              </div>
            </div>

            {/* Current passage pill */}
            <div className="inline-flex items-center gap-2 bg-teal-500/20 border border-teal-400/30 text-teal-300 text-sm font-medium px-4 py-2 rounded-full">
              <BookOpen className="w-4 h-4" />
              This week: {currentSeries.currentPassage}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT TO EXPECT ── */}
      <section className="section-pad px-4 bg-gray-50" id="schedule">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">
              Every Session
            </span>
            <h2 className="section-heading">
              What to <span className="text-gradient">Expect</span>
            </h2>
            <p className="section-subheading mx-auto">
              Each 90-minute gathering follows a rich rhythm designed to ground you in
              Scripture and connect you with community.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whatToExpect.map((item) => (
              <div key={item.title} className="card p-7 flex gap-5 items-start">
                <div className={`${item.color} p-3 rounded-xl flex-shrink-0`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-navy-900 text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UPCOMING SESSIONS ── */}
      <section className="section-pad px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
            <div>
              <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">
                Coming Up
              </span>
              <h2 className="section-heading">Upcoming Sessions</h2>
            </div>
            <span className="text-sm text-gray-500">All sessions: Wednesdays 7 PM, Room 201</span>
          </div>

          <div className="space-y-3">
            {upcomingSessions.map((session, idx) => (
              <div
                key={session.date}
                className={`card p-0 overflow-hidden ${session.status === 'next' ? 'ring-2 ring-blue-400' : ''}`}
              >
                <div className="flex items-stretch">
                  {/* Date badge */}
                  <div
                    className={`flex-shrink-0 w-20 flex flex-col items-center justify-center py-4 text-white font-bold ${
                      session.status === 'next' ? 'bg-blue-600' : 'bg-navy-800'
                    }`}
                  >
                    <span className="text-lg leading-tight">{session.date.split(' ')[0]}</span>
                    <span className="text-xs font-normal opacity-80">{session.date.split(' ')[1]}</span>
                    {session.status === 'next' && (
                      <span className="mt-1 text-xs bg-white text-blue-600 font-semibold px-1.5 py-0.5 rounded-full leading-none">
                        NEXT
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 px-6 py-4 flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-blue-600 font-semibold uppercase tracking-wide mb-0.5">
                        {session.passage}
                      </p>
                      <h4 className="font-serif font-bold text-navy-900 text-base leading-snug">
                        {session.topic}
                      </h4>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 flex-shrink-0">
                      <div
                        className="w-7 h-7 rounded-full bg-navy-100 text-navy-700 flex items-center justify-center text-xs font-bold"
                      >
                        {session.leader.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                      </div>
                      <span>{session.leader}</span>
                    </div>
                  </div>

                  {/* Row number */}
                  <div className="hidden md:flex items-center pr-5 text-sm text-gray-300 font-mono">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESOURCES ── */}
      <section className="bg-gray-50 section-pad px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">
              Study Materials
            </span>
            <h2 className="section-heading">
              Free <span className="text-gradient">Resources</span>
            </h2>
            <p className="section-subheading mx-auto">
              Downloadable guides and notes to help you go deeper between sessions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {resources.map((res) => (
              <a
                key={res.label}
                href={res.href}
                className="card p-5 flex items-center gap-4 group cursor-pointer"
              >
                <div className="bg-blue-50 group-hover:bg-blue-100 text-blue-600 p-3 rounded-xl transition-colors flex-shrink-0">
                  <res.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-navy-900 text-sm leading-tight">{res.label}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{res.sub}</p>
                </div>
                <Download className="w-4 h-4 text-gray-300 group-hover:text-blue-400 flex-shrink-0 transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section-pad px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">
              Community Voices
            </span>
            <h2 className="section-heading">
              What Members <span className="text-gradient">Are Saying</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card p-7 flex flex-col">
                {/* Quote icon */}
                <Quote className="w-8 h-8 text-blue-100 mb-4 flex-shrink-0" />
                <p className="text-gray-600 text-sm leading-relaxed flex-1 italic">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3 mt-6 pt-5 border-t border-gray-100">
                  <div
                    className={`w-10 h-10 rounded-full ${t.color} text-white text-sm font-bold flex items-center justify-center flex-shrink-0`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-navy-900 text-sm">{t.name}</p>
                    <p className="text-gray-400 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOIN CTA ── */}
      <section className="bg-gradient-to-br from-blue-600 to-navy-900 section-pad px-4 text-center relative overflow-hidden" id="join">
        <div className="absolute inset-0 opacity-10 text-white font-serif text-[20rem] leading-none flex items-center justify-center select-none pointer-events-none">
          ✝
        </div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-blue-100 text-sm font-medium px-4 py-2 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
            Open to everyone — no experience required
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
            Ready to Go Deeper<br />
            <span className="text-teal-300">in God&apos;s Word?</span>
          </h2>
          <p className="text-blue-100 text-lg mb-8 leading-relaxed">
            Join us this Wednesday at 7 PM in Fellowship Hall, Room 201.
            No sign-up required — just show up with an open heart and a Bible.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary text-base px-8 py-4">
              Get Directions
              <MapPin className="w-5 h-5" />
            </Link>
            <a
              href={`mailto:${teacher.email}`}
              className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-navy-900 font-semibold px-8 py-4 rounded-full transition-all duration-200 text-base"
            >
              Contact Pastor David
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* ── BACK TO MINISTRIES ── */}
      <section className="py-8 px-4 text-center bg-white border-t border-gray-100">
        <Link
          href="/ministries"
          className="inline-flex items-center gap-2 text-navy-700 hover:text-teal-500 font-medium transition-colors text-sm"
        >
          <ChevronRight className="w-4 h-4 rotate-180" />
          Back to All Ministries
        </Link>
      </section>
    </>
  );
}
