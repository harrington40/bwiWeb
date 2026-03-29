import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Music, Calendar, MapPin, Star, Mic,
  ArrowRight, ChevronRight, CheckCircle2, Quote, Mail, Phone,
  Video, Headphones, Palette, Heart,
} from 'lucide-react';

export const metadata: Metadata = {
  title: "Worship Arts | Fulfilling Word Int'l Church",
  description: 'Using music, dance, and visual arts to glorify God. Rehearsals every Thursday at 7 PM.',
};

const leader = {
  initials: 'NA',
  name: 'Minister Nana Agyemang',
  title: 'Worship Arts Director',
  credentials: 'B.Mus. Performance · Berklee College of Music',
  years: '15 years as a worship leader',
  bio: "Nana brings a rare blend of professional musicianship and deep worship theology to Fulfilling Word Int'l Church. A Berklee graduate and former touring musician, he answered the call to full-time worship ministry in 2011. He leads a 45-person team covering choir, praise band, dance ministry, and technical arts — crafting immersive worship experiences that draw every generation into God's presence.",
  email: 'nana@florchurch.org',
  phone: '+1 (555) 204-5500',
};

const schedule = [
  { icon: Calendar, label: 'Rehearsal Night', value: 'Every Thursday', sub: '7:00 PM – 9:00 PM' },
  { icon: MapPin, label: 'Location', value: 'Sanctuary / Studio', sub: 'Main Building · Ground Floor' },
  { icon: Mic, label: 'Auditions', value: 'Open Quarterly', sub: 'All instruments & voices' },
  { icon: Star, label: 'Team Size', value: '45 Members', sub: 'Choir, band, dance & tech' },
];

const programs = [
  { icon: Music, color: 'bg-teal-100 text-teal-600', title: 'Praise Team & Choir', desc: 'A 30-voice choir plus a 10-piece live band leading Sunday worship. Rehearsals are Thursday evenings.' },
  { icon: Mic, color: 'bg-purple-100 text-purple-600', title: 'Sunday Worship Setlist', desc: 'Carefully curated setlists blending contemporary Christian music with classic hymns in fresh arrangements.' },
  { icon: Headphones, color: 'bg-blue-100 text-blue-600', title: 'Technical Arts Ministry', desc: 'Sound engineers, lighting technicians, and visual media operators — essential behind-the-scenes servants.' },
  { icon: Palette, color: 'bg-rose-100 text-rose-600', title: 'Dance Ministry', desc: 'A 15-member dance troupe expressing the Gospel through movement, flags, and interpretive dance.' },
  { icon: Video, color: 'bg-green-100 text-green-600', title: 'Original Music', desc: 'The team produces and releases original worship music — available on all major streaming platforms.' },
  { icon: Heart, color: 'bg-amber-100 text-amber-600', title: 'Worship School', desc: 'Monthly sessions teaching worship theology, vocal technique, instrument skills, and stage etiquette.' },
];

const upcomingEvents = [
  { date: 'Apr 3', title: 'Thursday Rehearsal — Easter Series Prep', type: 'Weekly Rehearsal', color: 'bg-teal-500' },
  { date: 'Apr 13', title: 'Easter Sunday Full Production Rehearsal', type: 'Special Rehearsal', color: 'bg-purple-600' },
  { date: 'Apr 19', title: 'Youth Worship Takeover — Live Band Night', type: 'Collaboration', color: 'bg-blue-600' },
  { date: 'May 15', title: 'Original Song Recording Session', type: 'Studio Day', color: 'bg-rose-500' },
  { date: 'Jun 1', title: 'Open Auditions — All Roles', type: 'Quarterly Auditions', color: 'bg-green-600' },
];

const testimonials = [
  { initials: 'AA', color: 'bg-teal-500', name: 'Adwoa Ababio', role: 'Choir member, 3 years', quote: "Being on the worship team has transformed my prayer life. Nana doesn't just teach you to sing — he teaches you to encounter God." },
  { initials: 'KN', color: 'bg-purple-500', name: 'Kwabena Nyarko', role: 'Drummer', quote: "The technical standard here is genuinely professional. I've grown more as a musician in 2 years than in the previous 5." },
  { initials: 'EO', color: 'bg-rose-500', name: 'Efua Oteng', role: 'Dance ministry lead', quote: "I never thought dance had a place in church until I joined this team. Now I understand worship is a full-body conversation with God." },
];

export default function WorshipArtsPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-end pb-16 pt-36 px-4 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #134e4a 0%, #0f766e 40%, #0d9488 70%, #2dd4bf 100%)' }}>
        <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ background: 'radial-gradient(circle at 30% 70%, #fef3c7 0%, transparent 60%)' }} />
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[30rem] leading-none flex items-center justify-center select-none pointer-events-none">✝</div>
        <div className="relative z-10 max-w-4xl mx-auto w-full">
          <nav className="flex items-center gap-2 text-white/50 text-sm mb-6">
            <Link href="/ministries" className="hover:text-yellow-200 transition-colors">Ministries</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white/80">Worship Arts</span>
          </nav>
          <span className="text-yellow-200 font-semibold text-sm uppercase tracking-widest mb-3 block">Thursdays · 7:00 PM Rehearsal</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight">Worship Arts</h1>
          <p className="text-white/80 text-xl mt-5 max-w-2xl leading-relaxed">Using music, dance, and visual arts to glorify God and lead the congregation into authentic encounters with His presence.</p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link href="#audition" className="btn-primary text-base px-7 py-3.5">Join the Team <ArrowRight className="w-5 h-5" /></Link>
            <Link href="#programs" className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-amber-800 font-semibold px-7 py-3.5 rounded-full transition-all duration-200">Explore Ministries</Link>
          </div>
        </div>
      </section>

      {/* QUICK INFO */}
      <section className="py-6 px-4 bg-teal-500">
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
            <h2 className="section-heading">Worship Led by <span className="text-gradient">Excellence</span></h2>
          </div>
          <div className="card p-0 overflow-hidden max-w-3xl mx-auto">
            <div className="h-2 bg-gradient-to-r from-teal-400 via-amber-400 to-orange-400" />
            <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0 flex flex-col items-center gap-3">
                <div className="w-28 h-28 rounded-full flex items-center justify-center text-white text-3xl font-bold font-serif shadow-xl ring-4 ring-yellow-100"
                  style={{ background: 'linear-gradient(135deg, #d97706 0%, #b45309 50%, #92400e 100%)' }}>
                  {leader.initials}
                </div>
                <div className="flex gap-2">
                  <a href={`mailto:${leader.email}`} className="bg-yellow-50 hover:bg-yellow-100 text-yellow-700 p-2 rounded-lg transition-colors"><Mail className="w-4 h-4" /></a>
                  <a href={`tel:${leader.phone}`} className="bg-yellow-50 hover:bg-yellow-100 text-yellow-700 p-2 rounded-lg transition-colors"><Phone className="w-4 h-4" /></a>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-2xl font-bold text-navy-900">{leader.name}</h3>
                <p className="text-teal-600 font-semibold mt-1">{leader.title}</p>
                <div className="flex flex-wrap gap-3 mt-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 bg-yellow-50 text-yellow-700 text-xs font-medium px-3 py-1.5 rounded-full"><Star className="w-3 h-3" />{leader.credentials}</span>
                  <span className="inline-flex items-center gap-1.5 bg-navy-50 text-navy-700 text-xs font-medium px-3 py-1.5 rounded-full"><CheckCircle2 className="w-3 h-3" />{leader.years}</span>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">{leader.bio}</p>
                <div className="mt-5 pt-5 border-t border-gray-100 flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-teal-400" />{leader.email}</span>
                  <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-teal-400" />{leader.phone}</span>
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
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Our Departments</span>
            <h2 className="section-heading">One Team, <span className="text-gradient">Many Gifts</span></h2>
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
                  <p className="text-xs text-teal-600 font-semibold uppercase tracking-wide mb-0.5">{ev.type}</p>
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
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Team Stories</span>
            <h2 className="section-heading">Hearts Behind <span className="text-gradient">the Music</span></h2>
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

      {/* CTA / AUDITION */}
      <section className="section-pad px-4 text-center relative overflow-hidden" id="audition"
        style={{ background: 'linear-gradient(135deg, #78350f 0%, #d97706 100%)' }}>
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[20rem] leading-none flex items-center justify-center select-none pointer-events-none">✝</div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-5">Use Your Gift for <span className="text-yellow-200">God&apos;s Glory</span></h2>
          <p className="text-yellow-100 text-lg mb-8 leading-relaxed">Whether you sing, play, dance, or run lights — there&apos;s a place for your gift on this team. Next auditions: June 1.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary text-base px-8 py-4">Enquire About Auditions <ArrowRight className="w-5 h-5" /></Link>
            <a href={`mailto:${leader.email}`} className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-amber-800 font-semibold px-8 py-4 rounded-full transition-all duration-200 text-base">
              Email Minister Nana <Mail className="w-5 h-5" />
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
