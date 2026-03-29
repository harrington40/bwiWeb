import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Heart, Target, Eye } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    "Learn the story, mission, and values of Fulfilling Word Int'l Church — a community built on faith, hope, and love.",
};

const leadership = [
  {
    name: 'Pastor James Flor',
    role: 'Senior Pastor',
    bio: 'Pastor James has served the church for over 15 years with a heart for biblical teaching and compassionate leadership.',
    initial: 'JF',
    color: 'bg-navy-800',
  },
  {
    name: 'Pastor Sarah Flor',
    role: 'Associate Pastor & Women\'s Ministry',
    bio: 'Pastor Sarah leads our women\'s ministry and discipleship programs with passion and grace.',
    initial: 'SF',
    color: 'bg-teal-500',
  },
  {
    name: 'Elder David Thompson',
    role: 'Elder & Outreach Director',
    bio: 'David oversees our community outreach programs and ensures we are serving our city with excellence.',
    initial: 'DT',
    color: 'bg-blue-600',
  },
  {
    name: 'Minister Grace Okafor',
    role: 'Youth & Young Adult Minister',
    bio: 'Grace is passionate about empowering the next generation to walk boldly in their faith.',
    initial: 'GO',
    color: 'bg-purple-600',
  },
];

const coreValues = [
  { title: 'Scripture-Centered', desc: 'The Bible is our final authority for faith and practice.' },
  { title: 'Authentic Worship', desc: 'We worship God in spirit and truth, with all our hearts.' },
  { title: 'Radical Community', desc: 'We do life together — celebrating, grieving, and growing.' },
  { title: 'Generous Living', desc: 'We give freely of our time, talents, and treasure.' },
  { title: 'Compassionate Outreach', desc: 'We serve the vulnerable and pursue justice in our city.' },
  { title: 'Disciple-Making', desc: 'We equip every believer to become a disciple who makes disciples.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-end pb-16 pt-32 px-4 bg-gradient-to-br from-navy-950 to-navy-800 overflow-hidden">
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[30rem] leading-none flex items-center justify-center select-none">
          ✝
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="text-teal-400 font-semibold text-sm uppercase tracking-widest mb-3 block">
            Our Story
          </span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight">
            About Fulfilling Word Int'l Church
          </h1>
          <p className="text-white/70 text-xl mt-5 max-w-2xl leading-relaxed">
            A community rooted in love, growing in faith, and sent to serve the
            world around us.
          </p>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section-pad px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Target,
              title: 'Our Mission',
              color: 'text-teal-500',
              bg: 'bg-teal-50',
              body: 'To glorify God by making disciples who worship authentically, grow intentionally, and serve compassionately.',
            },
            {
              icon: Eye,
              title: 'Our Vision',
              color: 'text-navy-700',
              bg: 'bg-navy-50',
              body: 'To see every person — regardless of background — encounter the transforming love of Jesus Christ.',
            },
            {
              icon: Heart,
              title: 'Our Heart',
              color: 'text-red-500',
              bg: 'bg-red-50',
              body: 'We love people where they are, walk alongside them in their journey, and point them to eternal hope.',
            },
          ].map((item) => (
            <div key={item.title} className={`${item.bg} rounded-2xl p-8`}>
              <div className={`${item.color} mb-5`}>
                <item.icon className="w-10 h-10" />
              </div>
              <h2 className="font-serif font-bold text-2xl text-navy-900 mb-4">
                {item.title}
              </h2>
              <p className="text-gray-600 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-gray-50 section-pad px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Timeline */}
          <div className="space-y-6">
            {[
              { year: '2010', event: "Fulfilling Word Int'l Church founded with 30 families in a rented school hall." },
              { year: '2013', event: 'First permanent building opened. Youth Ministry launched.' },
              { year: '2016', event: 'Online streaming ministry launched, reaching thousands.' },
              { year: '2019', event: 'Community outreach center opened, serving 500+ families monthly.' },
              { year: '2024', event: 'Expanded campus, new Worship Arts Center dedicated.' },
              { year: 'Today', event: 'A growing family of 2,000+ committed to love and mission.' },
            ].map((item, i) => (
              <div key={i} className="flex gap-5 items-start">
                <div className="flex-shrink-0 bg-teal-500 text-white text-xs font-bold px-3 py-1.5 rounded-full min-w-[60px] text-center">
                  {item.year}
                </div>
                <p className="text-gray-700 pt-0.5">{item.event}</p>
              </div>
            ))}
          </div>

          <div>
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">
              15+ Years of Faith
            </span>
            <h2 className="section-heading mb-6">A Story of God's Faithfulness</h2>
            <p className="text-gray-600 leading-relaxed mb-5 text-lg">
              Fulfilling Word Int'l Church began with a simple prayer: "God, use us." What started
              as a small gathering in a school hall has grown into a thriving,
              multi-generational community touching thousands of lives.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Through seasons of joy and challenge, one thing has remained constant
              — God's faithfulness. We are humbled and grateful for every step of
              the journey, and excited for what lies ahead.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-pad px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">
              What We Believe
            </span>
            <h2 className="section-heading">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((val, i) => (
              <div key={i} className="border border-gray-100 rounded-2xl p-6 hover:border-teal-300 hover:shadow-md transition-all duration-200">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-teal-500 text-white text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <h3 className="font-serif font-bold text-navy-900 text-lg">{val.title}</h3>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed pl-10">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-gray-50 section-pad px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">
              Meet the Team
            </span>
            <h2 className="section-heading">Our Leadership</h2>
            <p className="section-subheading mx-auto">
              Serving with humility and dedication, our leaders are committed to
              equipping and empowering every member.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((leader) => (
              <div key={leader.name} className="card text-center p-6">
                <div
                  className={`${leader.color} w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-5`}
                >
                  {leader.initial}
                </div>
                <h3 className="font-serif font-bold text-navy-900 text-lg mb-1">
                  {leader.name}
                </h3>
                <p className="text-teal-500 text-sm font-semibold mb-4">{leader.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad px-4 bg-navy-950 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-white mb-5">
            Ready to Join Our Family?
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Come as you are. Stay and grow. You are welcome here.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary text-base px-8 py-4">
              Plan a Visit
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/sermons" className="btn-outline text-base px-8 py-4">
              Watch a Sermon
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
