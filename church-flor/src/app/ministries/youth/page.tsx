import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Users, Calendar, Clock, MapPin, Music, Book,
  ArrowRight, ChevronRight, Star, Heart, Zap,
  Instagram, Youtube, CheckCircle2, Quote, Mail, Phone, Globe,
} from 'lucide-react';

export const metadata: Metadata = {
  title: "Youth Ministry | Fulfilling Word Int'l Church",
  description: 'A high-energy, faith-building community for teens aged 12–18. Join us every Friday at 6:30 PM.',
};

const leader = {
  initials: 'KA',
  name: 'Pastor Kwame Asante',
  title: 'Youth & Young Adults Pastor',
  credentials: 'B.A. Youth Ministry · University of Ghana',
  years: '8 years with teens',
  bio: 'Pastor Kwame has a contagious passion for the next generation. Formerly a secondary school teacher, he blends relatable storytelling with deep biblical truth to help teenagers discover who they are in Christ. Under his leadership, the youth group has tripled in size and launched a mentorship program connecting teens with adult church members.',
  email: 'kwame@florchurch.org',
  phone: '+1 (555) 204-1100',
  instagram: '@florchurchyouth',
};

const schedule = [
  { icon: Calendar, label: 'Weekly Night', value: 'Every Friday', sub: '6:30 PM – 8:30 PM' },
  { icon: MapPin, label: 'Location', value: 'Youth Hall', sub: 'Lower Level · 123 Grace Ave' },
  { icon: Globe, label: 'Socials', value: '@florchurchyouth', sub: 'Instagram & YouTube' },
  { icon: Users, label: 'Age Group', value: 'Teens 12–18', sub: 'Grades 7 – 12' },
];

const programHighlights = [
  { icon: Zap, color: 'bg-purple-100 text-purple-600', title: 'High-Energy Worship', desc: 'A live band, lights, and heartfelt worship sets to get teens engaging with God authentically.' },
  { icon: Book, color: 'bg-blue-100 text-blue-600', title: 'Age-Relevant Teaching', desc: "Scripture applied to real teen challenges — identity, relationships, social media, purpose, and more." },
  { icon: Heart, color: 'bg-pink-100 text-pink-600', title: 'Mentorship Program', desc: 'Every teen is paired with a vetted adult mentor for monthly one-on-one discipleship conversations.' },
  { icon: Star, color: 'bg-yellow-100 text-yellow-600', title: 'Camps & Retreats', desc: 'Annual summer camp, winter retreat, and mid-year overnight — life-changing experiences every year.' },
  { icon: Music, color: 'bg-green-100 text-green-600', title: 'Youth Worship Team', desc: 'Teens who love music can audition to play on the youth worship team and serve the congregation.' },
  { icon: Users, color: 'bg-orange-100 text-orange-600', title: 'Small Groups', desc: 'Gender-based small groups led by trained youth leaders meeting bi-weekly for deeper community.' },
];

const upcomingEvents = [
  { date: 'Apr 4', title: 'Friday Night Lights', type: 'Weekly Service', color: 'bg-purple-600' },
  { date: 'Apr 11', title: 'Identity in Christ — Series Week 3', type: 'Teaching Night', color: 'bg-blue-600' },
  { date: 'Apr 19', title: 'Youth Worship Takeover', type: 'Special Service', color: 'bg-pink-600' },
  { date: 'Apr 26', title: 'Outreach Saturday — Community Clean-up', type: 'Service Project', color: 'bg-green-600' },
  { date: 'May 23', title: 'Spring Retreat — Cedar Ridge Camp', type: 'Overnight Retreat', color: 'bg-orange-600' },
];

const testimonials = [
  { initials: 'EN', color: 'bg-purple-500', name: 'Efia Nyarko', role: 'Age 16', quote: "Youth group is the highlight of my week. I've made my best friends here and actually started reading my Bible on my own." },
  { initials: 'JO', color: 'bg-sky-500', name: 'Joshua Owusu', role: 'Age 17', quote: "Pastor Kwame teaches things that actually make sense for my life. I never thought church could be this real." },
  { initials: 'AK', color: 'bg-pink-500', name: 'Ama Kufuor', role: 'Age 14', quote: "Camp last summer was the best week of my life. I gave my life to Christ on the last night. I haven't been the same since." },
];

export default function YouthMinistryPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-end pb-16 pt-36 px-4 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #3b0764 0%, #6d28d9 50%, #7c3aed 100%)' }}>
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle at 80% 20%, #f59e0b 0%, transparent 50%)' }} />
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[30rem] leading-none flex items-center justify-center select-none pointer-events-none">✝</div>
        <div className="relative z-10 max-w-4xl mx-auto w-full">
          <nav className="flex items-center gap-2 text-white/50 text-sm mb-6">
            <Link href="/ministries" className="hover:text-yellow-300 transition-colors">Ministries</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white/80">Youth Ministry</span>
          </nav>
          <span className="text-yellow-400 font-semibold text-sm uppercase tracking-widest mb-3 block">Every Friday · 6:30 PM</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight">Youth Ministry</h1>
          <p className="text-white/70 text-xl mt-5 max-w-2xl leading-relaxed">
            A safe, high-energy space for teens to encounter God, build real friendships, and discover their identity in Christ.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link href="#join" className="btn-primary text-base px-7 py-3.5">Join Youth Group <ArrowRight className="w-5 h-5" /></Link>
            <Link href="#events" className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-purple-900 font-semibold px-7 py-3.5 rounded-full transition-all duration-200">See Events</Link>
          </div>
        </div>
      </section>

      {/* QUICK INFO */}
      <section className="py-6 px-4" style={{ background: '#6d28d9' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {schedule.map((item) => (
            <div key={item.label} className="flex items-start gap-3 text-white">
              <div className="bg-white/20 p-2 rounded-lg mt-0.5"><item.icon className="w-4 h-4" /></div>
              <div>
                <div className="text-xs text-purple-200 uppercase tracking-wide">{item.label}</div>
                <div className="font-semibold text-sm">{item.value}</div>
                <div className="text-purple-200 text-xs">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LEADER */}
      <section className="section-pad px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Meet the Leader</span>
            <h2 className="section-heading">Led by <span className="text-gradient">Real People</span></h2>
          </div>
          <div className="card p-0 overflow-hidden max-w-3xl mx-auto">
            <div className="h-2 bg-gradient-to-r from-purple-500 via-violet-500 to-indigo-600" />
            <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0 flex flex-col items-center gap-3">
                <div className="w-28 h-28 rounded-full flex items-center justify-center text-white text-3xl font-bold font-serif shadow-xl ring-4 ring-purple-100"
                  style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 50%, #4c1d95 100%)' }}>
                  {leader.initials}
                </div>
                <div className="flex gap-2">
                  <a href={`mailto:${leader.email}`} className="bg-purple-50 hover:bg-purple-100 text-purple-600 p-2 rounded-lg transition-colors" title={leader.email}><Mail className="w-4 h-4" /></a>
                  <a href={`tel:${leader.phone}`} className="bg-purple-50 hover:bg-purple-100 text-purple-600 p-2 rounded-lg transition-colors" title={leader.phone}><Phone className="w-4 h-4" /></a>
                  <a href="#" className="bg-purple-50 hover:bg-purple-100 text-purple-600 p-2 rounded-lg transition-colors" title={leader.instagram}><Instagram className="w-4 h-4" /></a>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-2xl font-bold text-navy-900">{leader.name}</h3>
                <p className="text-purple-600 font-semibold mt-1">{leader.title}</p>
                <div className="flex flex-wrap gap-3 mt-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 bg-purple-50 text-purple-700 text-xs font-medium px-3 py-1.5 rounded-full"><Star className="w-3 h-3" />{leader.credentials}</span>
                  <span className="inline-flex items-center gap-1.5 bg-navy-50 text-navy-700 text-xs font-medium px-3 py-1.5 rounded-full"><CheckCircle2 className="w-3 h-3" />{leader.years}</span>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">{leader.bio}</p>
                <div className="mt-5 pt-5 border-t border-gray-100 flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-purple-400" />{leader.email}</span>
                  <span className="flex items-center gap-1.5"><Instagram className="w-4 h-4 text-purple-400" />{leader.instagram}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAM HIGHLIGHTS */}
      <section className="bg-gray-50 section-pad px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">What We Do</span>
            <h2 className="section-heading">Built for <span className="text-gradient">This Generation</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programHighlights.map((item) => (
              <div key={item.title} className="card p-7">
                <div className={`${item.color} p-3 rounded-xl w-fit mb-4`}><item.icon className="w-6 h-6" /></div>
                <h3 className="font-serif font-bold text-navy-900 text-lg mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="section-pad px-4" id="events">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">What&apos;s Coming</span>
            <h2 className="section-heading">Upcoming <span className="text-gradient">Events</span></h2>
          </div>
          <div className="space-y-3">
            {upcomingEvents.map((ev) => (
              <div key={ev.date} className="card p-0 overflow-hidden flex">
                <div className={`${ev.color} flex-shrink-0 w-20 flex flex-col items-center justify-center text-white font-bold py-4`}>
                  <span className="text-lg leading-tight">{ev.date.split(' ')[0]}</span>
                  <span className="text-xs font-normal opacity-80">{ev.date.split(' ')[1]}</span>
                </div>
                <div className="flex-1 px-6 py-4 flex flex-col md:flex-row md:items-center gap-1 md:gap-6">
                  <div className="flex-1">
                    <p className="text-xs text-purple-600 font-semibold uppercase tracking-wide mb-0.5">{ev.type}</p>
                    <h4 className="font-serif font-bold text-navy-900 text-base">{ev.title}</h4>
                  </div>
                  <Clock className="w-4 h-4 text-gray-300 flex-shrink-0 hidden md:block" />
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
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Teen Voices</span>
            <h2 className="section-heading">Straight from <span className="text-gradient">the Youth</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card p-7 flex flex-col">
                <Quote className="w-8 h-8 text-purple-100 mb-4" />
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
        style={{ background: 'linear-gradient(135deg, #4c1d95 0%, #6d28d9 100%)' }}>
        <div className="absolute inset-0 opacity-10 text-white font-serif text-[20rem] leading-none flex items-center justify-center select-none pointer-events-none">✝</div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-5">Your Teen Belongs <span className="text-yellow-300">Here</span></h2>
          <p className="text-purple-200 text-lg mb-8 leading-relaxed">No dress code, no judgment — just real community, real faith, and real fun. Show up this Friday at 6:30 PM.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary text-base px-8 py-4">Get in Touch <ArrowRight className="w-5 h-5" /></Link>
            <a href={`mailto:${leader.email}`} className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-purple-900 font-semibold px-8 py-4 rounded-full transition-all duration-200 text-base">
              Email Pastor Kwame <Mail className="w-5 h-5" />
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
