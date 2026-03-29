import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  BookOpen, Users, Music, Baby, Globe, Heart,
  Utensils, Mic, ArrowRight, ChevronRight
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Ministries',
  description:
    'Discover the many ministry departments at Flor Church — connect, grow, and serve through our community programs.',
};

const ministries = [
  {
    icon: BookOpen,
    title: 'Bible Study',
    slug: '/ministries/bible-study',
    tag: 'Adults',
    color: 'bg-blue-600',
    tagColor: 'bg-blue-50 text-blue-600',
    day: 'Wednesdays 7 PM',
    avatar: '/ministries/biblestudy-head.png',
    description:
      "Dive deep into God's Word in a small-group setting. We work through books of the Bible verse by verse, building solid biblical foundations.",
    highlights: ['Expository teaching', 'Small group discussion', 'Prayer time', 'All skill levels welcome'],
  },
  {
    icon: Users,
    title: 'Youth Ministry',
    slug: '/ministries/youth',
    tag: 'Teens 12-18',
    color: 'bg-purple-600',
    tagColor: 'bg-purple-50 text-purple-600',
    day: 'Fridays 6:30 PM',
    avatar: '/ministries/youth-head.png',
    description:
      'A high-energy, safe space for teenagers to encounter God, build real friendships, and discover their identity in Christ.',
    highlights: ['Dynamic worship', 'Age-appropriate teaching', 'Mentorship', 'Camps & retreats'],
  },
  {
    icon: Baby,
    title: "Children's Ministry",
    slug: '/ministries/childrens',
    tag: 'Ages 0-11',
    color: 'bg-yellow-500',
    tagColor: 'bg-yellow-50 text-yellow-600',
    day: 'Every Sunday',
    avatar: '/ministries/childrens-head.png',
    description:
      'Fun, interactive Bible lessons designed to help children fall in love with Jesus in a safe and nurturing environment.',
    highlights: ['Age-graded classes', 'Safe nursery care', 'Creative arts', 'Scripture memorization'],
  },
  {
    icon: Heart,
    title: "Women's Ministry",
    slug: '/ministries/womens',
    tag: 'Women',
    color: 'bg-pink-600',
    tagColor: 'bg-pink-50 text-pink-600',
    day: 'Tuesdays 10 AM',
    avatar: '/ministries/womens-head.png',
    description:
      'A sisterhood grounded in Scripture and authentic fellowship. Monthly events, Bible studies, and mentorship programs.',
    highlights: ['Monthly gatherings', 'Mentorship programs', "Women's conferences", 'Support circles'],
  },
  {
    icon: Mic,
    title: "Men's Ministry",
    slug: '/ministries/mens',
    tag: 'Men',
    color: 'bg-navy-700',
    tagColor: 'bg-navy-50 text-navy-700',
    day: 'Saturdays 8 AM',
    avatar: '/ministries/mens-head.png',
    description:
      'Equipping men to lead their families, workplaces, and communities with godly character and servant-hearted courage.',
    highlights: ["Men's breakfasts", 'Accountability groups', 'Leadership development', 'Service projects'],
  },
  {
    icon: Music,
    title: 'Worship Arts',
    slug: '/ministries/worship-arts',
    tag: 'Creative',
    color: 'bg-gold-500',
    tagColor: 'bg-gold-50 text-gold-600',
    day: 'Thursdays 7 PM',
    avatar: '/ministries/worship-head.png',
    description:
      'Using music, dance, and visual arts to glorify God and lead the congregation into authentic encounters with His presence.',
    highlights: ['Choir & praise team', 'Dance ministry', 'Technical arts', 'Open auditions'],
  },
  {
    icon: Globe,
    title: 'Missions & Outreach',
    slug: '/ministries/missions',
    tag: 'Community',
    color: 'bg-green-600',
    tagColor: 'bg-green-50 text-green-600',
    day: 'Monthly',
    avatar: '/ministries/missions-head.png',
    description:
      'Taking the love of Jesus beyond our walls — locally and globally. Join us in serving the least, the lost, and the lonely.',
    highlights: ['Local food banks', 'Foreign missions', 'Community clean-ups', 'Hospital visits'],
  },
  {
    icon: Utensils,
    title: 'Hospitality Ministry',
    slug: '/ministries/hospitality',
    tag: 'All Ages',
    color: 'bg-orange-500',
    tagColor: 'bg-orange-50 text-orange-600',
    day: 'Every Sunday',
    avatar: '/ministries/hospitality-head.png',
    description:
      'Creating a warm, welcoming atmosphere where every visitor immediately feels at home from the moment they arrive.',
    highlights: ['Welcome team', 'Ushers & greeters', 'Café ministry', 'Special events'],
  },
];

export default function MinistriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-end pb-16 pt-32 px-4 bg-gradient-to-br from-navy-950 via-navy-800 to-navy-900 overflow-hidden">
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[30rem] leading-none flex items-center justify-center select-none">
          ✝
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="text-gold-400 font-semibold text-sm uppercase tracking-widest mb-3 block">
            Get Connected
          </span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight">
            Our Ministries
          </h1>
          <p className="text-white/70 text-xl mt-5 max-w-2xl leading-relaxed">
            There is a place for you in the body of Christ. Find your ministry,
            your community, and your calling.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="section-pad px-4 max-w-4xl mx-auto text-center">
        <h2 className="section-heading mb-6">
          Grow, Serve & <span className="text-gradient">Connect</span>
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          At Flor Church, we believe that every believer is gifted for ministry.
          Our departments are designed to help you develop your gifts, deepen your
          faith, and make a real difference in the lives of others.
        </p>
      </section>

      {/* Ministry Grid */}
      <section className="pb-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {ministries.map((ministry) => (
            <Link key={ministry.title} href={ministry.slug} className="card p-0 flex flex-col group hover:ring-2 hover:ring-white/30 transition-all">
              {/* Card Header */}
              <div className={`${ministry.color} p-6 flex items-center gap-4`}>
                <div className="bg-white/20 p-3 rounded-xl">
                  <ministry.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif font-bold text-white text-xl">{ministry.title}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full">
                      {ministry.tag}
                    </span>
                    <span className="text-white/70 text-xs">{ministry.day}</span>
                  </div>
                </div>
                {ministry.avatar && (
                  <div className="flex-shrink-0 w-12 h-12 rounded-full overflow-hidden ring-2 ring-white/40 shadow-lg">
                    <Image
                      src={ministry.avatar}
                      alt={`${ministry.title} leader`}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <ArrowRight className="w-5 h-5 text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all flex-shrink-0" />
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-gray-600 leading-relaxed mb-5">{ministry.description}</p>
                <ul className="space-y-2 mt-auto">
                  {ministry.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-gray-500">
                      <ChevronRight className="w-4 h-4 text-gold-400 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 pt-4 border-t border-gray-100">
                  <span className="inline-flex items-center gap-1.5 text-navy-700 text-sm font-semibold group-hover:gap-2.5 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gold-500 section-pad px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-white mb-5">
            Not Sure Where to Start?
          </h2>
          <p className="text-gold-100 text-lg mb-8 leading-relaxed">
            Contact us and we'll help you find the ministry that fits your
            season of life and your God-given gifts.
          </p>
          <Link href="/contact" className="btn-navy text-base px-8 py-4">
            Get in Touch
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
