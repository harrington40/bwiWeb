import Link from 'next/link';
import FundraisingThermometer from '@/components/FundraisingThermometer';
import {
  Play,
  ArrowRight,
  Heart,
  BookOpen,
  Users,
  Music,
  ChevronRight,
  Calendar,
} from 'lucide-react';

const ministryHighlights = [
  {
    icon: BookOpen,
    title: 'Bible Study',
    description: 'Deep dive into Scripture every Wednesday evening. All levels welcome.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Users,
    title: 'Youth Ministry',
    description: 'A safe, fun space for teens to grow in faith and friendship.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: Heart,
    title: 'Community Outreach',
    description: 'Serving our neighbors with love through food banks and local initiatives.',
    color: 'bg-red-50 text-red-600',
  },
  {
    icon: Music,
    title: 'Worship Arts',
    description: 'Glorifying God through music, dance, and creative expression.',
    color: 'bg-gold-50 text-gold-600',
  },
];

const recentSermons = [
  {
    id: 1,
    title: 'Walking in Faith',
    speaker: 'Pastor James Flor',
    date: 'March 24, 2026',
    series: 'Hebrews: The Better Way',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
    duration: '42 min',
  },
  {
    id: 2,
    title: 'The Power of Prayer',
    speaker: 'Pastor James Flor',
    date: 'March 17, 2026',
    series: 'Hebrews: The Better Way',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
    duration: '38 min',
  },
  {
    id: 3,
    title: 'Grace and Truth',
    speaker: 'Pastor Sarah Flor',
    date: 'March 10, 2026',
    series: 'Special Series',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
    duration: '45 min',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-800 to-navy-900" />
        {/* Decorative shapes */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-96 h-96 bg-gold-400 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl" />
        </div>
        {/* Cross watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
          <div className="text-white font-serif text-[40rem] leading-none select-none">✝</div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-teal-600/70 border border-white/50 backdrop-blur-sm text-white text-sm font-semibold px-5 py-2.5 rounded-full mb-8 shadow-lg shadow-black/30">
            <span className="inline-block w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
            Sunday Wisdom Service — 9:00 AM · In-Person &amp; Online
          </div>

          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Where Faith
            <span className="block text-gradient">Comes Alive</span>
          </h1>

          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            A vibrant, welcoming community rooted in God's Word. Join us as we
            worship, grow, and serve together — every week.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/sermons" className="btn-primary text-base px-8 py-4">
              <Play className="w-5 h-5" />
              Watch Live
            </Link>
            <Link href="/about" className="btn-outline text-base px-8 py-4">
              Plan a Visit
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 max-w-md mx-auto">
            {[
              { value: '15+', label: 'Years of Ministry' },
              { value: '2K+', label: 'Church Family' },
              { value: '50+', label: 'Sermon Topics' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-gold-400 font-serif">{stat.value}</div>
                <div className="text-white/60 text-xs mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 text-xs">
          <span>Scroll</span>
          <div className="w-0.5 h-8 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* ── FUNDRAISING THERMOMETER (toggled via admin) ── */}
      <FundraisingThermometer />

      {/* ── SERVICE TIMES ── */}
      <section className="bg-gold-500 py-10 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Calendar, label: 'Sunday', time: '9:00 AM – 11:00 AM', note: 'Wisdom Service' },
            { icon: Calendar, label: 'Tuesday', time: '6:00 PM – 7:30 PM', note: 'Communion Service' },
            { icon: Calendar, label: 'Friday', time: '6:00 PM – 7:30 PM', note: 'Fast & Prayers Service' },
            { icon: Calendar, label: 'Thursday (Women)', time: '10:00 AM – 12:00 PM', note: "Women's Fast & Prayer" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-4 text-white">
              <div className="bg-white/20 p-3 rounded-xl">
                <item.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="font-semibold text-lg">{item.label}</div>
                <div className="font-bold text-xl">{item.time}</div>
                <div className="text-white/90 text-sm">{item.note}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── WELCOME ── */}
      <section className="section-pad max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-3 block">
              Our Welcome
            </span>
            <h2 className="section-heading mb-6">
              You Are Not Alone — <br />
              <span className="text-gradient">You Belong Here</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6 text-lg">
              At Fulfilling Word Int'l Church, we believe every person is created with purpose and
              deserving of love. Whether you are searching for faith, returning to
              church, or looking to go deeper — there is a place for you here.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              We are a multi-generational family of believers committed to authentic
              worship, life-transforming teaching, and compassionate community.
            </p>
            <Link href="/about" className="btn-primary">
              Learn Our Story
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Visual card grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Worship', emoji: '🙏', bg: 'bg-navy-50' },
              { label: 'Community', emoji: '❤️', bg: 'bg-gold-50' },
              { label: 'Growth', emoji: '🌱', bg: 'bg-green-50' },
              { label: 'Outreach', emoji: '🤝', bg: 'bg-blue-50' },
            ].map((c) => (
              <div
                key={c.label}
                className={`${c.bg} rounded-2xl p-8 flex flex-col items-center justify-center gap-3 aspect-square`}
              >
                <span className="text-4xl">{c.emoji}</span>
                <span className="font-semibold text-navy-800">{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MINISTRIES ── */}
      <section className="bg-gray-50 section-pad px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-3 block">
              Get Involved
            </span>
            <h2 className="section-heading">Our Ministries</h2>
            <p className="section-subheading mx-auto">
              Find your place in the body of Christ through one of our many
              ministries designed for every stage of life.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ministryHighlights.map((ministry) => {
              const href = ministry.title === 'Bible Study' ? '/ministries/bible-study' : null;
              const inner = (
                <>
                  <div className={`${ministry.color} w-12 h-12 rounded-xl flex items-center justify-center mb-5`}>
                    <ministry.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-navy-900 text-xl mb-3">
                    {ministry.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {ministry.description}
                  </p>
                  {href && (
                    <span className="inline-flex items-center gap-1 text-blue-600 text-xs font-semibold mt-4">
                      Learn more <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  )}
                </>
              );
              return href ? (
                <Link key={ministry.title} href={href} className="card p-6 hover:ring-2 hover:ring-blue-300 transition-all">
                  {inner}
                </Link>
              ) : (
                <div key={ministry.title} className="card p-6">
                  {inner}
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link href="/ministries" className="btn-navy">
              View All Ministries
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── RECENT SERMONS ── */}
      <section className="section-pad px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-3 block">
                Latest Messages
              </span>
              <h2 className="section-heading">Recent Sermons</h2>
            </div>
            <Link href="/sermons" className="btn-outline bg-transparent border-navy-800 text-navy-800 hover:bg-navy-800 hover:text-white">
              View All Sermons
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentSermons.map((sermon) => (
              <Link key={sermon.id} href="/sermons" className="card group">
                <div className="relative">
                  <div className="bg-gradient-to-br from-navy-800 to-navy-950 aspect-video flex items-center justify-center">
                    <div className="bg-white/10 p-5 rounded-full group-hover:bg-gold-500 transition-colors duration-200">
                      <Play className="w-8 h-8 text-white fill-white" />
                    </div>
                  </div>
                  <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-md">
                    {sermon.duration}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-gold-500 text-xs font-semibold uppercase tracking-wider mb-2">
                    {sermon.series}
                  </p>
                  <h3 className="font-serif font-bold text-navy-900 text-lg mb-2 group-hover:text-gold-600 transition-colors">
                    {sermon.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{sermon.speaker}</p>
                  <p className="text-gray-400 text-xs mt-1">{sermon.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── GIVING CTA ── */}
      <section className="relative bg-navy-950 section-pad px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold-400 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <Heart className="w-12 h-12 text-gold-400 mx-auto mb-6" />
          <h2 className="font-serif text-4xl font-bold text-white mb-5">
            Partner in the Mission
          </h2>
          <p className="text-white/70 text-lg leading-relaxed mb-10">
            Your generosity fuels lives changed by the Gospel — locally and around
            the world. Every gift, big or small, makes an eternal difference.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/giving" className="btn-primary text-base px-8 py-4">
              Give Online Now
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/about" className="btn-outline text-base px-8 py-4">
              Learn About Giving
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
