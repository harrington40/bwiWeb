import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Baby, Calendar, MapPin, Users, Star, Heart,
  BookOpen, Music, Shield, ArrowRight, ChevronRight,
  CheckCircle2, Quote, Mail, Phone, Smile,
} from 'lucide-react';

export const metadata: Metadata = {
  title: "Children's Ministry | Fulfilling Word Int'l Church",
  description: "Fun, safe, and Jesus-centred classes for children ages 0–11. Every Sunday morning.",
};

const leader = {
  initials: 'GF',
  name: 'Mrs. Grace Frimpong',
  title: "Children's Ministry Director",
  credentials: 'B.Ed. Early Childhood · Cape Coast Univ.',
  years: '11 years in children\'s ministry',
  bio: "Grace has dedicated over a decade to creating safe, joyful, and spiritually rich environments for children. A licensed early-childhood educator and mother of three, she leads a team of 24 vetted volunteers who deliver age-graded lessons, crafts, and worship to over 120 children every Sunday. Her vision: every child leaving knowing Jesus loves them personally.",
  email: 'grace@florchurch.org',
  phone: '+1 (555) 204-2200',
};

const schedule = [
  { icon: Calendar, label: 'Service Days', value: 'Every Sunday', sub: '8:00 AM & 10:30 AM' },
  { icon: MapPin, label: 'Location', value: 'Children\'s Wing', sub: 'Ground Floor · Building B' },
  { icon: Baby, label: 'Nursery', value: 'Ages 0–3', sub: 'Dedicated nursery care' },
  { icon: Users, label: 'Team', value: '24 Volunteers', sub: 'All background-checked' },
];

const programs = [
  { icon: Baby, color: 'bg-yellow-100 text-yellow-600', title: 'Nursery (0–3)', desc: 'A safe, loving nursery with trained carers. Your infant will be sung to, played with, and loved every service.' },
  { icon: Smile, color: 'bg-orange-100 text-orange-600', title: 'Toddlers (3–5)', desc: 'Story time, songs, simple crafts, and big-motion worship designed for little bodies and curious minds.' },
  { icon: BookOpen, color: 'bg-blue-100 text-blue-600', title: 'Primary (6–8)', desc: 'Interactive Bible lessons, memory verse challenges, and group activities that make Scripture stick.' },
  { icon: Star, color: 'bg-purple-100 text-purple-600', title: 'Junior (9–11)', desc: 'Deeper teaching, leadership opportunities, and a junior worship team to prepare kids for youth group.' },
  { icon: Music, color: 'bg-green-100 text-green-600', title: 'Kids Worship', desc: "High-energy worship sets featuring kid-friendly songs, dance, and instruments — pure joy on a Sunday morning." },
  { icon: Shield, color: 'bg-rose-100 text-rose-600', title: 'Safe Environment', desc: 'Every volunteer is background-checked, trained in safeguarding, and follows our strict child-protection policy.' },
];

const upcomingEvents = [
  { date: 'Apr 6', title: "Palm Sunday Kids Celebration", type: 'Special Service', color: 'bg-yellow-500' },
  { date: 'Apr 13', title: 'Easter Egg Hunt & Story', type: 'Family Event', color: 'bg-orange-500' },
  { date: 'Apr 27', title: 'Scripture Memory Bee', type: 'Monthly Challenge', color: 'bg-blue-500' },
  { date: 'May 18', title: "Kids' Takeover Sunday", type: 'Special Service', color: 'bg-purple-500' },
  { date: 'Jun 7', title: 'Vacation Bible School (VBS)', type: '3-Day Intensive', color: 'bg-rose-500' },
];

const testimonials = [
  { initials: 'PA', color: 'bg-yellow-400', name: 'Philip & Adwoa', role: 'Parents of 3', quote: "Our kids literally cry if they miss Sunday children's church. What the team has built is extraordinary — safe, fun, and deeply biblical." },
  { initials: 'BM', color: 'bg-blue-500', name: 'Blessing Mensah', role: 'Parent', quote: "My daughter memorised 12 scripture verses last term. She now reads her Bible to her dolls. I owe that to Mrs Grace's team." },
  { initials: 'KO', color: 'bg-rose-500', name: 'Kofi & Efua Oteng', role: 'New members', quote: "As a new family, we were nervous. Within one Sunday the kids were begging to come back. It felt like home immediately." },
];

export default function ChildrensMinistryPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-end pb-16 pt-36 px-4 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #78350f 0%, #d97706 50%, #f59e0b 100%)' }}>
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle at 20% 80%, #fef3c7 0%, transparent 60%)' }} />
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[30rem] leading-none flex items-center justify-center select-none pointer-events-none">✝</div>
        <div className="relative z-10 max-w-4xl mx-auto w-full">
          <nav className="flex items-center gap-2 text-white/50 text-sm mb-6">
            <Link href="/ministries" className="hover:text-yellow-200 transition-colors">Ministries</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white/80">Children&apos;s Ministry</span>
          </nav>
          <span className="text-yellow-200 font-semibold text-sm uppercase tracking-widest mb-3 block">Every Sunday · Both Services</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight">Children&apos;s Ministry</h1>
          <p className="text-white/80 text-xl mt-5 max-w-2xl leading-relaxed">Fun, safe, and Jesus-centred classes for ages 0–11. While you worship, your children encounter God too.</p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link href="#join" className="btn-primary text-base px-7 py-3.5">Register Your Child <ArrowRight className="w-5 h-5" /></Link>
            <Link href="#programs" className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-yellow-800 font-semibold px-7 py-3.5 rounded-full transition-all duration-200">Our Programs</Link>
          </div>
        </div>
      </section>

      {/* QUICK INFO */}
      <section className="py-6 px-4 bg-yellow-500">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {schedule.map((item) => (
            <div key={item.label} className="flex items-start gap-3 text-white">
              <div className="bg-white/20 p-2 rounded-lg mt-0.5"><item.icon className="w-4 h-4" /></div>
              <div>
                <div className="text-xs text-yellow-100 uppercase tracking-wide">{item.label}</div>
                <div className="font-semibold text-sm">{item.value}</div>
                <div className="text-yellow-100 text-xs">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LEADER */}
      <section className="section-pad px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Meet the Director</span>
            <h2 className="section-heading">Our Children Are in <span className="text-gradient">Safe Hands</span></h2>
          </div>
          <div className="card p-0 overflow-hidden max-w-3xl mx-auto">
            <div className="h-2 bg-gradient-to-r from-yellow-400 via-orange-400 to-rose-400" />
            <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0 flex flex-col items-center gap-3">
                <div className="w-28 h-28 rounded-full flex items-center justify-center text-white text-3xl font-bold font-serif shadow-xl ring-4 ring-yellow-100"
                  style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 50%, #b45309 100%)' }}>
                  {leader.initials}
                </div>
                <div className="flex gap-2">
                  <a href={`mailto:${leader.email}`} className="bg-yellow-50 hover:bg-yellow-100 text-yellow-700 p-2 rounded-lg transition-colors"><Mail className="w-4 h-4" /></a>
                  <a href={`tel:${leader.phone}`} className="bg-yellow-50 hover:bg-yellow-100 text-yellow-700 p-2 rounded-lg transition-colors"><Phone className="w-4 h-4" /></a>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-2xl font-bold text-navy-900">{leader.name}</h3>
                <p className="text-yellow-600 font-semibold mt-1">{leader.title}</p>
                <div className="flex flex-wrap gap-3 mt-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 bg-yellow-50 text-yellow-700 text-xs font-medium px-3 py-1.5 rounded-full"><Star className="w-3 h-3" />{leader.credentials}</span>
                  <span className="inline-flex items-center gap-1.5 bg-navy-50 text-navy-700 text-xs font-medium px-3 py-1.5 rounded-full"><CheckCircle2 className="w-3 h-3" />{leader.years}</span>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">{leader.bio}</p>
                <div className="mt-5 pt-5 border-t border-gray-100 flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-yellow-500" />{leader.email}</span>
                  <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-yellow-500" />{leader.phone}</span>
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
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Age Groups</span>
            <h2 className="section-heading">A Class for <span className="text-gradient">Every Child</span></h2>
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

      {/* UPCOMING EVENTS */}
      <section className="section-pad px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Mark Your Calendar</span>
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
                  <p className="text-xs text-yellow-600 font-semibold uppercase tracking-wide mb-0.5">{ev.type}</p>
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
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Parent Stories</span>
            <h2 className="section-heading">What <span className="text-gradient">Parents Say</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card p-7 flex flex-col">
                <Quote className="w-8 h-8 text-yellow-100 mb-4" />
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
        style={{ background: 'linear-gradient(135deg, #92400e 0%, #d97706 100%)' }}>
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[20rem] leading-none flex items-center justify-center select-none pointer-events-none">✝</div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-5">Bring Your <span className="text-yellow-200">Little Ones</span></h2>
          <p className="text-yellow-100 text-lg mb-8 leading-relaxed">Drop-in is always welcome. Come Sunday and one of our team will walk you through check-in personally.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary text-base px-8 py-4">Get in Touch <ArrowRight className="w-5 h-5" /></Link>
            <a href={`mailto:${leader.email}`} className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-yellow-800 font-semibold px-8 py-4 rounded-full transition-all duration-200 text-base">
              Email Mrs Grace <Mail className="w-5 h-5" />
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
