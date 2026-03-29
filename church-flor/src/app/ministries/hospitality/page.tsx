import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Utensils, Calendar, MapPin, Users, Star, Heart,
  ArrowRight, ChevronRight, CheckCircle2, Quote, Mail, Phone,
  Coffee, Smile, HandHeart, Gift,
} from 'lucide-react';

export const metadata: Metadata = {
  title: "Hospitality Ministry | Fulfilling Word Int'l Church",
  description: 'Creating a warm, welcoming home for every visitor and member. Serving every Sunday and at all church events.',
};

const leader = {
  initials: 'AB',
  name: 'Sis. Adwoa Boateng',
  title: 'Hospitality Ministry Coordinator',
  credentials: 'Diploma Hospitality Management · Accra Poly',
  years: '6 years coordinating hospitality',
  bio: "Adwoa has a gift that cannot be taught — she makes every single person feel like the most important person in the room. A trained hospitality professional and committed follower of Jesus, she leads a 35-member team of ushers, greeters, café volunteers, and event coordinators. Her north star is simple: no one leaves Fulfilling Word Int'l Church feeling invisible.",
  email: 'adwoa@florchurch.org',
  phone: '+1 (555) 204-7700',
};

const schedule = [
  { icon: Calendar, label: 'Active Days', value: 'Every Sunday', sub: 'Plus all church events' },
  { icon: MapPin, label: 'Base', value: 'Welcome Desk', sub: 'Main Entrance · Lobby' },
  { icon: Coffee, label: 'Café Ministry', value: 'Pre-Service', sub: 'From 30 mins before service' },
  { icon: Users, label: 'Team', value: '35 Volunteers', sub: 'Greeters, ushers & café' },
];

const programs = [
  { icon: Smile, color: 'bg-orange-100 text-orange-600', title: 'Welcome Team', desc: 'First impressions that last — our greeters station themselves at every entrance to offer a warm handshake and a genuine smile.' },
  { icon: HandHeart, color: 'bg-rose-100 text-rose-600', title: 'Usher Ministry', desc: 'Trained ushers guide members and first-timers to seats, manage orderly seating, and assist during offering and communion.' },
  { icon: Coffee, color: 'bg-amber-100 text-amber-600', title: 'Café Ministry', desc: 'Free tea, coffee, and light snacks served 30 minutes before every service in the lobby — come early and connect.' },
  { icon: Gift, color: 'bg-purple-100 text-purple-600', title: 'First-Timers Desk', desc: 'A dedicated welcome station for first-time visitors — receive a gift bag, a church guide, and a personal introduction to our team.' },
  { icon: Utensils, color: 'bg-green-100 text-green-600', title: 'Special Events', desc: 'The hospitality team coordinates all reception catering for weddings, funerals, baby dedications, and church conferences.' },
  { icon: Heart, color: 'bg-pink-100 text-pink-600', title: 'Care & Follow-up', desc: 'New visitors receive a personal follow-up call within 48 hours from a member of the hospitality team.' },
];

const upcomingEvents = [
  { date: 'Apr 6', title: 'Sunday Morning Welcome & Café Setup', type: 'Weekly Service', color: 'bg-orange-500' },
  { date: 'Apr 13', title: 'Easter Sunday — Full Hospitality Deployment', type: 'Special Service', color: 'bg-rose-500' },
  { date: 'Apr 19', title: 'Volunteer Training — New Usher Orientation', type: 'Training', color: 'bg-amber-600' },
  { date: 'May 3', title: "Ladies' Brunch Co-ordination & Décor Setup", type: 'Event Support', color: 'bg-purple-500' },
  { date: 'May 25', title: 'Sunday Service + First-Timers Reception Lunch', type: 'Monthly Lunch', color: 'bg-green-600' },
];

const testimonials = [
  { initials: 'JN', color: 'bg-orange-400', name: 'James Nkrumah', role: 'First-time visitor turned member', quote: "I walked in not knowing a soul. A greeter spotted me, walked me to a seat, introduced me to three people, and invited me to lunch. I was back the next Sunday." },
  { initials: 'EK', color: 'bg-rose-500', name: 'Emilia Koomson', role: 'Member since 2022', quote: "Sis. Adwoa has built something rare — a team that genuinely loves people. You feel it the moment you walk through the door." },
  { initials: 'PO', color: 'bg-purple-500', name: 'Patrick Opoku', role: 'Usher, 2 years', quote: "Serving on this team has made me a better person. I used to be painfully shy. Now I look forward to meeting new people every Sunday." },
];

export default function HospitalityMinistryPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-end pb-16 pt-36 px-4 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #7c2d12 0%, #c2410c 50%, #f97316 100%)' }}>
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle at 20% 80%, #fef3c7 0%, transparent 60%)' }} />
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[30rem] leading-none flex items-center justify-center select-none pointer-events-none">✝</div>
        <div className="relative z-10 max-w-4xl mx-auto w-full">
          <nav className="flex items-center gap-2 text-white/50 text-sm mb-6">
            <Link href="/ministries" className="hover:text-orange-200 transition-colors">Ministries</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white/80">Hospitality Ministry</span>
          </nav>
          <span className="text-orange-200 font-semibold text-sm uppercase tracking-widest mb-3 block">Every Sunday &amp; Church Events</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight">Hospitality Ministry</h1>
          <p className="text-white/80 text-xl mt-5 max-w-2xl leading-relaxed">Creating a warm, welcoming atmosphere where every visitor immediately feels at home from the moment they arrive.</p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link href="#volunteer" className="btn-primary text-base px-7 py-3.5">Join the Team <ArrowRight className="w-5 h-5" /></Link>
            <Link href="#programs" className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-orange-800 font-semibold px-7 py-3.5 rounded-full transition-all duration-200">What We Do</Link>
          </div>
        </div>
      </section>

      {/* QUICK INFO */}
      <section className="py-6 px-4 bg-orange-500">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {schedule.map((item) => (
            <div key={item.label} className="flex items-start gap-3 text-white">
              <div className="bg-white/20 p-2 rounded-lg mt-0.5"><item.icon className="w-4 h-4" /></div>
              <div>
                <div className="text-xs text-orange-100 uppercase tracking-wide">{item.label}</div>
                <div className="font-semibold text-sm">{item.value}</div>
                <div className="text-orange-100 text-xs">{item.sub}</div>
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
            <h2 className="section-heading">The Face of <span className="text-gradient">Welcome</span></h2>
          </div>
          <div className="card p-0 overflow-hidden max-w-3xl mx-auto">
            <div className="h-2 bg-gradient-to-r from-orange-400 via-amber-400 to-rose-400" />
            <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0 flex flex-col items-center gap-3">
                <div className="w-28 h-28 rounded-full flex items-center justify-center text-white text-3xl font-bold font-serif shadow-xl ring-4 ring-orange-100"
                  style={{ background: 'linear-gradient(135deg, #f97316 0%, #c2410c 50%, #7c2d12 100%)' }}>
                  {leader.initials}
                </div>
                <div className="flex gap-2">
                  <a href={`mailto:${leader.email}`} className="bg-orange-50 hover:bg-orange-100 text-orange-700 p-2 rounded-lg transition-colors"><Mail className="w-4 h-4" /></a>
                  <a href={`tel:${leader.phone}`} className="bg-orange-50 hover:bg-orange-100 text-orange-700 p-2 rounded-lg transition-colors"><Phone className="w-4 h-4" /></a>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-2xl font-bold text-navy-900">{leader.name}</h3>
                <p className="text-orange-600 font-semibold mt-1">{leader.title}</p>
                <div className="flex flex-wrap gap-3 mt-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 bg-orange-50 text-orange-700 text-xs font-medium px-3 py-1.5 rounded-full"><Star className="w-3 h-3" />{leader.credentials}</span>
                  <span className="inline-flex items-center gap-1.5 bg-navy-50 text-navy-700 text-xs font-medium px-3 py-1.5 rounded-full"><CheckCircle2 className="w-3 h-3" />{leader.years}</span>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">{leader.bio}</p>
                <div className="mt-5 pt-5 border-t border-gray-100 flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-orange-400" />{leader.email}</span>
                  <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-orange-400" />{leader.phone}</span>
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
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">How We Serve</span>
            <h2 className="section-heading">Every Role <span className="text-gradient">Matters</span></h2>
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
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Calendar</span>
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
                  <p className="text-xs text-orange-600 font-semibold uppercase tracking-wide mb-0.5">{ev.type}</p>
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
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Welcome Stories</span>
            <h2 className="section-heading">The Power of <span className="text-gradient">a Welcome</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card p-7 flex flex-col">
                <Quote className="w-8 h-8 text-orange-100 mb-4" />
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
      <section className="section-pad px-4 text-center relative overflow-hidden" id="volunteer"
        style={{ background: 'linear-gradient(135deg, #7c2d12 0%, #c2410c 100%)' }}>
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[20rem] leading-none flex items-center justify-center select-none pointer-events-none">✝</div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-5">Be the <span className="text-orange-200">Welcome</span> Someone Needs</h2>
          <p className="text-orange-100 text-lg mb-8 leading-relaxed">If you love people and love Jesus, this is your team. No experience needed — just show up with a smile.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary text-base px-8 py-4">Join the Team <ArrowRight className="w-5 h-5" /></Link>
            <a href={`mailto:${leader.email}`} className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-orange-800 font-semibold px-8 py-4 rounded-full transition-all duration-200 text-base">
              Email Sis. Adwoa <Mail className="w-5 h-5" />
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
