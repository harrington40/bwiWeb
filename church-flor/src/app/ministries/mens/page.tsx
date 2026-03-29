import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Mic, Calendar, MapPin, Users, Star, Shield,
  ArrowRight, ChevronRight, CheckCircle2, Quote, Mail, Phone,
  Coffee, Target, Book, Heart,
} from 'lucide-react';

export const metadata: Metadata = {
  title: "Men's Ministry | Fulfilling Word Int'l Church",
  description: "Equipping men to lead with godly character. Join us every Saturday at 8 AM for breakfast and the Word.",
};

const leader = {
  initials: 'SB',
  name: 'Elder Samuel Boateng',
  title: "Men's Ministry Director",
  credentials: 'B.A. Theology · Regent University',
  years: '12 years of men\'s discipleship',
  bio: "Elder Samuel has a heart for men who are willing to grow. A businessman and elder of the church for over a decade, he leads iron-sharpening conversations over breakfast every Saturday. His approach is direct, practical, and deeply biblical — covering everything from marriage and fatherhood to purpose, finances, and spiritual warfare. Under his leadership the men's group has grown from 12 to over 80 active members.",
  email: 'samuel@florchurch.org',
  phone: '+1 (555) 204-4400',
};

const schedule = [
  { icon: Calendar, label: 'Men\'s Breakfast', value: 'Every Saturday', sub: '8:00 AM – 9:30 AM' },
  { icon: MapPin, label: 'Location', value: 'Main Hall', sub: 'Second Floor · Building A' },
  { icon: Coffee, label: 'Breakfast', value: 'Full Breakfast', sub: 'Served from 7:45 AM' },
  { icon: Users, label: 'Community', value: '80+ Men', sub: 'Ages 18 and above' },
];

const programs = [
  { icon: Coffee, color: 'bg-amber-100 text-amber-600', title: 'Men\'s Breakfast', desc: 'A full cooked breakfast followed by teaching and open discussion. No suits required — come as you are.' },
  { icon: Book, color: 'bg-blue-100 text-blue-600', title: 'Biblical Manhood Series', desc: 'Deep-dive teaching series covering identity, integrity, marriage, fatherhood, and godly leadership.' },
  { icon: Target, color: 'bg-navy-100 text-navy-700', title: 'Accountability Groups', desc: 'Small groups of 4–6 men meeting weekly for honest, confidential accountability and prayer.' },
  { icon: Shield, color: 'bg-green-100 text-green-600', title: 'Leadership Development', desc: 'Training men to lead in the home, workplace, and church through workshops and mentorship.' },
  { icon: Heart, color: 'bg-rose-100 text-rose-600', title: 'Marriage & Family', desc: 'Dedicated sessions for husbands and fathers — practical, Scripture-based wisdom for the home.' },
  { icon: Users, color: 'bg-purple-100 text-purple-600', title: 'Service Projects', desc: 'Quarterly hands-on community service — men working side by side, building brotherhood in action.' },
];

const upcomingEvents = [
  { date: 'Apr 5', title: "Men's Breakfast — 'Purpose-Driven Work' Series Wk 4", type: 'Weekly Meeting', color: 'bg-navy-800' },
  { date: 'Apr 12', title: 'Accountability Group Formations', type: 'Special Session', color: 'bg-blue-700' },
  { date: 'Apr 19', title: 'Marriage Workshop — Communication that Connects', type: 'Workshop', color: 'bg-amber-600' },
  { date: 'May 3', title: 'Community Service — Neighbourhood Renovation', type: 'Service Project', color: 'bg-green-600' },
  { date: 'Jun 6', title: "Annual Men's Conference — 'Unshakeable'", type: '1-Day Conference', color: 'bg-purple-700' },
];

const testimonials = [
  { initials: 'KO', color: 'bg-navy-700', name: 'Kofi Owusu', role: 'Father of 2', quote: "The accountability group changed my marriage. Being able to be honest with other men about my failures and get real prayer was something I never knew I needed." },
  { initials: 'FK', color: 'bg-blue-600', name: 'Francis Kwarteng', role: 'Young professional', quote: "I came not knowing a single person. Elder Samuel made me feel like I belonged from week one. Now I help lead a small group." },
  { initials: 'DE', color: 'bg-amber-600', name: 'Daniel Edusei', role: 'Member since 2020', quote: "The men here are the real deal. No pretence. No performance. Just men who love God and push each other to be better." },
];

export default function MensMinistryPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-end pb-16 pt-36 px-4 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #1d4ed8 100%)' }}>
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle at 90% 10%, #2dd4bf 0%, transparent 50%)' }} />
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[30rem] leading-none flex items-center justify-center select-none pointer-events-none">✝</div>
        <div className="relative z-10 max-w-4xl mx-auto w-full">
          <nav className="flex items-center gap-2 text-white/50 text-sm mb-6">
            <Link href="/ministries" className="hover:text-blue-300 transition-colors">Ministries</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white/80">Men&apos;s Ministry</span>
          </nav>
          <span className="text-blue-300 font-semibold text-sm uppercase tracking-widest mb-3 block">Every Saturday · 8:00 AM</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight">Men&apos;s Ministry</h1>
          <p className="text-white/70 text-xl mt-5 max-w-2xl leading-relaxed">Equipping men to lead their families, workplaces, and communities with godly character and servant-hearted courage.</p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link href="#join" className="btn-primary text-base px-7 py-3.5">Join the Brotherhood <ArrowRight className="w-5 h-5" /></Link>
            <Link href="#programs" className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-blue-900 font-semibold px-7 py-3.5 rounded-full transition-all duration-200">What We Do</Link>
          </div>
        </div>
      </section>

      {/* QUICK INFO */}
      <section className="py-6 px-4 bg-navy-800">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {schedule.map((item) => (
            <div key={item.label} className="flex items-start gap-3 text-white">
              <div className="bg-white/20 p-2 rounded-lg mt-0.5"><item.icon className="w-4 h-4" /></div>
              <div>
                <div className="text-xs text-blue-200 uppercase tracking-wide">{item.label}</div>
                <div className="font-semibold text-sm">{item.value}</div>
                <div className="text-blue-200 text-xs">{item.sub}</div>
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
            <h2 className="section-heading">Led by a <span className="text-gradient">Man of Integrity</span></h2>
          </div>
          <div className="card p-0 overflow-hidden max-w-3xl mx-auto">
            <div className="h-2 bg-gradient-to-r from-navy-800 via-blue-700 to-blue-500" />
            <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0 flex flex-col items-center gap-3">
                <div className="w-28 h-28 rounded-full flex items-center justify-center text-white text-3xl font-bold font-serif shadow-xl ring-4 ring-blue-100"
                  style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #2563eb 100%)' }}>
                  {leader.initials}
                </div>
                <div className="flex gap-2">
                  <a href={`mailto:${leader.email}`} className="bg-blue-50 hover:bg-blue-100 text-blue-700 p-2 rounded-lg transition-colors"><Mail className="w-4 h-4" /></a>
                  <a href={`tel:${leader.phone}`} className="bg-blue-50 hover:bg-blue-100 text-blue-700 p-2 rounded-lg transition-colors"><Phone className="w-4 h-4" /></a>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-2xl font-bold text-navy-900">{leader.name}</h3>
                <p className="text-blue-700 font-semibold mt-1">{leader.title}</p>
                <div className="flex flex-wrap gap-3 mt-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1.5 rounded-full"><Star className="w-3 h-3" />{leader.credentials}</span>
                  <span className="inline-flex items-center gap-1.5 bg-navy-50 text-navy-700 text-xs font-medium px-3 py-1.5 rounded-full"><CheckCircle2 className="w-3 h-3" />{leader.years}</span>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">{leader.bio}</p>
                <div className="mt-5 pt-5 border-t border-gray-100 flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-blue-400" />{leader.email}</span>
                  <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-blue-400" />{leader.phone}</span>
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
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Iron Sharpens Iron</span>
            <h2 className="section-heading">Built for <span className="text-gradient">Real Men</span></h2>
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
                  <p className="text-xs text-blue-700 font-semibold uppercase tracking-wide mb-0.5">{ev.type}</p>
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
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Brotherhood Stories</span>
            <h2 className="section-heading">Voices of <span className="text-gradient">Our Men</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card p-7 flex flex-col">
                <Quote className="w-8 h-8 text-blue-100 mb-4" />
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
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)' }}>
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[20rem] leading-none flex items-center justify-center select-none pointer-events-none">✝</div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-5">Show Up This <span className="text-blue-300">Saturday</span></h2>
          <p className="text-blue-200 text-lg mb-8 leading-relaxed">Breakfast is on us. Come hungry — for food and for God&apos;s Word. Saturday 8 AM, Main Hall.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary text-base px-8 py-4">Get in Touch <ArrowRight className="w-5 h-5" /></Link>
            <a href={`mailto:${leader.email}`} className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-navy-900 font-semibold px-8 py-4 rounded-full transition-all duration-200 text-base">
              Email Elder Samuel <Mail className="w-5 h-5" />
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
