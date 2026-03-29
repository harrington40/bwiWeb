import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Heart, Calendar, MapPin, Users, Star, BookOpen,
  ArrowRight, ChevronRight, CheckCircle2, Quote, Mail, Phone, Coffee,
} from 'lucide-react';

export const metadata: Metadata = {
  title: "Women's Ministry | Fulfilling Word Int'l Church",
  description: "A sisterhood grounded in Scripture and authentic fellowship. Join us every Tuesday at 10 AM.",
};

const leader = {
  initials: 'EA',
  name: 'Sis. Esther Amponsah',
  title: "Women's Ministry Coordinator",
  credentials: 'M.A. Pastoral Counselling · Trinity College',
  years: '9 years in women\'s ministry',
  bio: "Esther is a passionate advocate for the wholeness of every woman — spiritually, emotionally, and practically. A certified pastoral counsellor and mother of two, she has facilitated healing circles, mentorship programmes, and women's conferences that have impacted hundreds of lives across the region. Her ministry philosophy: every woman has a story worth hearing and a calling worth pursuing.",
  email: 'esther@florchurch.org',
  phone: '+1 (555) 204-3300',
};

const schedule = [
  { icon: Calendar, label: 'Weekly Meeting', value: 'Every Tuesday', sub: '10:00 AM – 11:30 AM' },
  { icon: MapPin, label: 'Location', value: 'Garden Room', sub: 'First Floor · Building A' },
  { icon: Coffee, label: 'Fellowship', value: 'Light Refreshments', sub: 'Served from 9:30 AM' },
  { icon: Users, label: 'Community', value: 'Women of All Ages', sub: 'Singles, married & mothers' },
];

const programs = [
  { icon: BookOpen, color: 'bg-pink-100 text-pink-600', title: 'Weekly Bible Study', desc: 'Verse-by-verse study of books of the Bible led by Esther, combining teaching with life application.' },
  { icon: Heart, color: 'bg-rose-100 text-rose-600', title: 'Support Circles', desc: 'Confidential support groups for grief, marriage challenges, single motherhood, and personal healing.' },
  { icon: Star, color: 'bg-purple-100 text-purple-600', title: 'Mentorship Program', desc: 'Older women in the faith are paired with younger women for intentional, one-on-one discipleship.' },
  { icon: Users, color: 'bg-blue-100 text-blue-600', title: "Women's Conference", desc: "Annual two-day women's conference featuring guest speakers, workshops, and a gala dinner." },
  { icon: Coffee, color: 'bg-amber-100 text-amber-600', title: 'Monthly Brunches', desc: 'Quarterly Saturday brunches — relaxed, fun, and a great entry point for women new to the church.' },
  { icon: CheckCircle2, color: 'bg-green-100 text-green-600', title: 'Prayer Network', desc: 'A women-exclusive intercessory prayer chain covering personal needs, families, and the nation.' },
];

const upcomingEvents = [
  { date: 'Apr 1', title: 'Tuesday Morning Study — Proverbs 31 Series Wk 5', type: 'Weekly Meeting', color: 'bg-pink-500' },
  { date: 'Apr 12', title: 'Saturday Brunch — "Finding Your Voice"', type: 'Quarterly Brunch', color: 'bg-rose-500' },
  { date: 'Apr 22', title: 'Mentorship Matching Ceremony', type: 'Special Event', color: 'bg-purple-500' },
  { date: 'May 9', title: "Mother's Day Celebration Service", type: 'Church-Wide Event', color: 'bg-amber-500' },
  { date: 'Jun 20', title: "Annual Women's Conference — 'Limitless'", type: '2-Day Conference', color: 'bg-indigo-500' },
];

const testimonials = [
  { initials: 'RA', color: 'bg-pink-500', name: 'Ruth Acheampong', role: 'Member since 2018', quote: "The support circle helped me through my divorce in ways I can\'t fully express. These women are my family now." },
  { initials: 'PM', color: 'bg-purple-500', name: 'Priscilla Mensah', role: 'New member', quote: "I came to my first brunch knowing nobody. By the end I had three new friends and a mentor. Esther has created something special here." },
  { initials: 'AS', color: 'bg-rose-500', name: 'Abena Sarpong', role: 'Young professional', quote: "As a busy working woman I wondered if I'd fit in. This group celebrates women at every stage. I feel seen and loved." },
];

export default function WomensMinistryPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-end pb-16 pt-36 px-4 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #831843 0%, #be185d 50%, #ec4899 100%)' }}>
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle at 80% 20%, #fbcfe8 0%, transparent 50%)' }} />
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[30rem] leading-none flex items-center justify-center select-none pointer-events-none">✝</div>
        <div className="relative z-10 max-w-4xl mx-auto w-full">
          <nav className="flex items-center gap-2 text-white/50 text-sm mb-6">
            <Link href="/ministries" className="hover:text-pink-200 transition-colors">Ministries</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white/80">Women&apos;s Ministry</span>
          </nav>
          <span className="text-pink-200 font-semibold text-sm uppercase tracking-widest mb-3 block">Every Tuesday · 10:00 AM</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight">Women&apos;s Ministry</h1>
          <p className="text-white/80 text-xl mt-5 max-w-2xl leading-relaxed">A sisterhood grounded in Scripture, transparency, and the unshakeable love of God. Every woman welcome.</p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link href="#join" className="btn-primary text-base px-7 py-3.5">Join the Sisterhood <ArrowRight className="w-5 h-5" /></Link>
            <Link href="#programs" className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-pink-800 font-semibold px-7 py-3.5 rounded-full transition-all duration-200">Our Programs</Link>
          </div>
        </div>
      </section>

      {/* QUICK INFO */}
      <section className="py-6 px-4 bg-pink-600">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {schedule.map((item) => (
            <div key={item.label} className="flex items-start gap-3 text-white">
              <div className="bg-white/20 p-2 rounded-lg mt-0.5"><item.icon className="w-4 h-4" /></div>
              <div>
                <div className="text-xs text-pink-200 uppercase tracking-wide">{item.label}</div>
                <div className="font-semibold text-sm">{item.value}</div>
                <div className="text-pink-200 text-xs">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LEADER */}
      <section className="section-pad px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Meet the Coordinator</span>
            <h2 className="section-heading">Led by a <span className="text-gradient">Woman of Purpose</span></h2>
          </div>
          <div className="card p-0 overflow-hidden max-w-3xl mx-auto">
            <div className="h-2 bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400" />
            <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0 flex flex-col items-center gap-3">
                <div className="w-28 h-28 rounded-full flex items-center justify-center text-white text-3xl font-bold font-serif shadow-xl ring-4 ring-pink-100"
                  style={{ background: 'linear-gradient(135deg, #ec4899 0%, #be185d 50%, #881337 100%)' }}>
                  {leader.initials}
                </div>
                <div className="flex gap-2">
                  <a href={`mailto:${leader.email}`} className="bg-pink-50 hover:bg-pink-100 text-pink-600 p-2 rounded-lg transition-colors"><Mail className="w-4 h-4" /></a>
                  <a href={`tel:${leader.phone}`} className="bg-pink-50 hover:bg-pink-100 text-pink-600 p-2 rounded-lg transition-colors"><Phone className="w-4 h-4" /></a>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-2xl font-bold text-navy-900">{leader.name}</h3>
                <p className="text-pink-600 font-semibold mt-1">{leader.title}</p>
                <div className="flex flex-wrap gap-3 mt-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 bg-pink-50 text-pink-700 text-xs font-medium px-3 py-1.5 rounded-full"><Star className="w-3 h-3" />{leader.credentials}</span>
                  <span className="inline-flex items-center gap-1.5 bg-navy-50 text-navy-700 text-xs font-medium px-3 py-1.5 rounded-full"><CheckCircle2 className="w-3 h-3" />{leader.years}</span>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">{leader.bio}</p>
                <div className="mt-5 pt-5 border-t border-gray-100 flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-pink-400" />{leader.email}</span>
                  <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-pink-400" />{leader.phone}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="bg-gray-50 section-pad px-4" id="programs">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">What We Offer</span>
            <h2 className="section-heading">Programs for <span className="text-gradient">Every Season</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((p) => (
              <div key={p.title} className="card p-7">
                <div className={`${p.color} p-3 rounded-xl w-fit mb-4`}><p.icon className="w-6 h-6" /></div>
                <h3 className="font-serif font-bold text-navy-900 text-lg mb-2">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="section-pad px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Coming Up</span>
            <h2 className="section-heading">Upcoming <span className="text-gradient">Events</span></h2>
          </div>
          <div className="space-y-3">
            {upcomingEvents.map((ev) => (
              <div key={ev.date} className="card p-0 overflow-hidden flex">
                <div className={`${ev.color} flex-shrink-0 w-20 flex flex-col items-center justify-center text-white font-bold py-4`}>
                  <span className="text-lg">{ev.date.split(' ')[0]}</span>
                  <span className="text-xs font-normal opacity-80">{ev.date.split(' ')[1]}</span>
                </div>
                <div className="flex-1 px-6 py-4">
                  <p className="text-xs text-pink-600 font-semibold uppercase tracking-wide mb-0.5">{ev.type}</p>
                  <h4 className="font-serif font-bold text-navy-900 text-base">{ev.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-gray-50 section-pad px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Sisterhood Stories</span>
            <h2 className="section-heading">Voices of <span className="text-gradient">Our Women</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card p-7 flex flex-col">
                <Quote className="w-8 h-8 text-pink-100 mb-4" />
                <p className="text-gray-600 text-sm leading-relaxed flex-1 italic">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3 mt-6 pt-5 border-t border-gray-100">
                  <div className={`w-10 h-10 rounded-full ${t.color} text-white text-sm font-bold flex items-center justify-center flex-shrink-0`}>{t.initials}</div>
                  <div><p className="font-semibold text-navy-900 text-sm">{t.name}</p><p className="text-gray-400 text-xs">{t.role}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad px-4 text-center relative overflow-hidden" id="join"
        style={{ background: 'linear-gradient(135deg, #831843 0%, #be185d 100%)' }}>
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[20rem] leading-none flex items-center justify-center select-none pointer-events-none">✝</div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-5">You Are <span className="text-pink-200">Not Alone</span></h2>
          <p className="text-pink-100 text-lg mb-8 leading-relaxed">Join us this Tuesday at 10 AM for coffee, community, and the Word of God. No registration required.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary text-base px-8 py-4">Get Directions <MapPin className="w-5 h-5" /></Link>
            <a href={`mailto:${leader.email}`} className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-pink-800 font-semibold px-8 py-4 rounded-full transition-all duration-200 text-base">
              Contact Sis. Esther <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-8 px-4 text-center bg-white border-t border-gray-100">
        <Link href="/ministries" className="inline-flex items-center gap-2 text-navy-700 hover:text-teal-500 font-medium transition-colors text-sm">
          <ChevronRight className="w-4 h-4 rotate-180" />Back to All Ministries
        </Link>
      </section>
    </>
  );
}
