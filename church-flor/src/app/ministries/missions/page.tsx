import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Globe, Calendar, MapPin, Users, Heart, Star,
  ArrowRight, ChevronRight, CheckCircle2, Quote, Mail, Phone,
  Package, HandHeart, Plane, ShoppingBag,
} from 'lucide-react';

export const metadata: Metadata = {
  title: "Missions & Outreach | Fulfilling Word Int'l Church",
  description: 'Taking the love of Jesus beyond our walls — locally and globally. Join us in serving our community and the world.',
};

const leader = {
  initials: 'JA',
  name: 'Deacon Joe Asare',
  title: 'Missions & Outreach Coordinator',
  credentials: 'B.A. International Development · Legon',
  years: '7 years in community development',
  bio: "Joe's heart breaks for the things that break God's heart. A former NGO worker turned deacon, he coordinates a sprawling network of local outreach programs and international mission partnerships. From weekly food bank runs to annual mission trips abroad, Joe equips and mobilises church members to be the hands and feet of Jesus at every opportunity.",
  email: 'joe@florchurch.org',
  phone: '+1 (555) 204-6600',
};

const schedule = [
  { icon: Calendar, label: 'Monthly Meeting', value: 'First Saturday', sub: '9:00 AM – 11:00 AM' },
  { icon: MapPin, label: 'Base Location', value: 'Community Hall', sub: 'Ground Floor · Building C' },
  { icon: Globe, label: 'Reach', value: 'Local & Global', sub: '3 partner countries' },
  { icon: Users, label: 'Volunteers', value: '60+ Active', sub: 'All ages welcome' },
];

const programs = [
  { icon: ShoppingBag, color: 'bg-green-100 text-green-600', title: 'Weekly Food Bank', desc: 'Every Wednesday afternoon our team distributes food parcels to over 80 families in the neighbourhood.' },
  { icon: Plane, color: 'bg-blue-100 text-blue-600', title: 'Foreign Mission Trips', desc: "Annual short-term mission trips to Ghana, Kenya, and Honduras — construction, medical outreach, and church planting." },
  { icon: Heart, color: 'bg-rose-100 text-rose-600', title: 'Hospital Visitation', desc: "Teams visit three local hospitals weekly to pray with patients, offer comfort, and share God's love." },
  { icon: HandHeart, color: 'bg-orange-100 text-orange-600', title: 'Community Clean-ups', desc: "Quarterly neighbourhood clean-up events that serve our city and open doors for gospel conversations." },
  { icon: Package, color: 'bg-purple-100 text-purple-600', title: 'Back-to-School Drive', desc: "Annual school supplies drive distributing backpacks and stationery to over 200 underprivileged children." },
  { icon: Globe, color: 'bg-teal-100 text-teal-600', title: 'Global Partnerships', desc: "We partner with three overseas ministries, providing regular financial support and prayer coverage." },
];

const upcomingEvents = [
  { date: 'Apr 5', title: 'Outreach Team Monthly Meeting', type: 'Planning Meeting', color: 'bg-green-600' },
  { date: 'Apr 9', title: 'Wednesday Food Bank Run', type: 'Weekly Outreach', color: 'bg-teal-600' },
  { date: 'Apr 26', title: 'Neighbourhood Clean-up Drive', type: 'Community Service', color: 'bg-orange-500' },
  { date: 'May 10', title: 'Back-to-School Drive Launch', type: 'Donation Drive', color: 'bg-purple-600' },
  { date: 'Jul 10', title: 'Honduras Mission Trip Departure', type: 'International Mission', color: 'bg-blue-600' },
];

const testimonials = [
  { initials: 'MA', color: 'bg-green-500', name: 'Mabel Acquah', role: 'Volunteer, 4 years', quote: "I went on my first mission trip terrified. I came back knowing this is what I was made for. Joe makes it accessible for everyone." },
  { initials: 'RB', color: 'bg-blue-500', name: 'Richard Boadu', role: 'Food bank team', quote: "Every Wednesday I get to look someone in the eyes and say 'God sees you.' That&apos;s not just volunteering — that's ministry." },
  { initials: 'CA', color: 'bg-teal-500', name: 'Christiana Adu', role: 'New volunteer', quote: "I joined expecting to give. I've received far more than I've given. This ministry has completely reset my perspective on life and faith." },
];

export default function MissionsOutreachPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-end pb-16 pt-36 px-4 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #064e3b 0%, #065f46 40%, #10b981 100%)' }}>
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle at 80% 20%, #2dd4bf 0%, transparent 50%)' }} />
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[30rem] leading-none flex items-center justify-center select-none pointer-events-none">✝</div>
        <div className="relative z-10 max-w-4xl mx-auto w-full">
          <nav className="flex items-center gap-2 text-white/50 text-sm mb-6">
            <Link href="/ministries" className="hover:text-green-200 transition-colors">Ministries</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white/80">Missions &amp; Outreach</span>
          </nav>
          <span className="text-green-200 font-semibold text-sm uppercase tracking-widest mb-3 block">Local &amp; Global</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight">Missions &amp; Outreach</h1>
          <p className="text-white/70 text-xl mt-5 max-w-2xl leading-relaxed">Taking the love of Jesus beyond our walls — locally and globally. Join us in serving the least, the lost, and the lonely.</p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link href="#volunteer" className="btn-primary text-base px-7 py-3.5">Get Involved <ArrowRight className="w-5 h-5" /></Link>
            <Link href="#programs" className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-green-800 font-semibold px-7 py-3.5 rounded-full transition-all duration-200">What We Do</Link>
          </div>
        </div>
      </section>

      {/* QUICK INFO */}
      <section className="py-6 px-4 bg-green-700">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {schedule.map((item) => (
            <div key={item.label} className="flex items-start gap-3 text-white">
              <div className="bg-white/20 p-2 rounded-lg mt-0.5"><item.icon className="w-4 h-4" /></div>
              <div>
                <div className="text-xs text-green-200 uppercase tracking-wide">{item.label}</div>
                <div className="font-semibold text-sm">{item.value}</div>
                <div className="text-green-200 text-xs">{item.sub}</div>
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
            <h2 className="section-heading">Serving Led by <span className="text-gradient">Compassion</span></h2>
          </div>
          <div className="card p-0 overflow-hidden max-w-3xl mx-auto">
            <div className="h-2 bg-gradient-to-r from-green-500 via-teal-500 to-emerald-400" />
            <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0 flex flex-col items-center gap-3">
                <div className="w-28 h-28 rounded-full flex items-center justify-center text-white text-3xl font-bold font-serif shadow-xl ring-4 ring-green-100"
                  style={{ background: 'linear-gradient(135deg, #10b981 0%, #065f46 50%, #064e3b 100%)' }}>
                  {leader.initials}
                </div>
                <div className="flex gap-2">
                  <a href={`mailto:${leader.email}`} className="bg-green-50 hover:bg-green-100 text-green-700 p-2 rounded-lg transition-colors"><Mail className="w-4 h-4" /></a>
                  <a href={`tel:${leader.phone}`} className="bg-green-50 hover:bg-green-100 text-green-700 p-2 rounded-lg transition-colors"><Phone className="w-4 h-4" /></a>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-2xl font-bold text-navy-900">{leader.name}</h3>
                <p className="text-green-700 font-semibold mt-1">{leader.title}</p>
                <div className="flex flex-wrap gap-3 mt-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-xs font-medium px-3 py-1.5 rounded-full"><Star className="w-3 h-3" />{leader.credentials}</span>
                  <span className="inline-flex items-center gap-1.5 bg-navy-50 text-navy-700 text-xs font-medium px-3 py-1.5 rounded-full"><CheckCircle2 className="w-3 h-3" />{leader.years}</span>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">{leader.bio}</p>
                <div className="mt-5 pt-5 border-t border-gray-100 flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-green-500" />{leader.email}</span>
                  <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-green-500" />{leader.phone}</span>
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
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Ways to Serve</span>
            <h2 className="section-heading">Love in <span className="text-gradient">Action</span></h2>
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
            <h2 className="section-heading">Upcoming <span className="text-gradient">Opportunities</span></h2>
          </div>
          <div className="space-y-3">
            {upcomingEvents.map((ev) => (
              <div key={ev.date} className="card p-0 overflow-hidden flex">
                <div className={`${ev.color} flex-shrink-0 w-20 flex flex-col items-center justify-center text-white font-bold py-4`}>
                  <span className="text-lg">{ev.date.split(' ')[0]}</span>
                  <span className="text-xs font-normal opacity-80">{ev.date.split(' ')[1]}</span>
                </div>
                <div className="flex-1 px-6 py-4">
                  <p className="text-xs text-green-700 font-semibold uppercase tracking-wide mb-0.5">{ev.type}</p>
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
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Volunteer Stories</span>
            <h2 className="section-heading">Changed by <span className="text-gradient">Serving</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card p-7 flex flex-col">
                <Quote className="w-8 h-8 text-green-100 mb-4" />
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
        style={{ background: 'linear-gradient(135deg, #064e3b 0%, #065f46 100%)' }}>
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[20rem] leading-none flex items-center justify-center select-none pointer-events-none">✝</div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-5">Be the <span className="text-green-300">Hands of Jesus</span></h2>
          <p className="text-green-100 text-lg mb-8 leading-relaxed">No experience needed — just a willing heart. Reach out and we&apos;ll match you with the perfect serving opportunity.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary text-base px-8 py-4">Sign Up to Volunteer <ArrowRight className="w-5 h-5" /></Link>
            <a href={`mailto:${leader.email}`} className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-green-800 font-semibold px-8 py-4 rounded-full transition-all duration-200 text-base">
              Email Deacon Joe <Mail className="w-5 h-5" />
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
