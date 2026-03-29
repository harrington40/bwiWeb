import Link from 'next/link';
import { Church, MapPin, Phone, Mail, Youtube, Facebook, Instagram, Twitter } from 'lucide-react';

const serviceSchedule = [
  { day: 'Sunday', time: '9:00 AM – 11:00 AM — Wisdom Service' },
  { day: 'Tuesday', time: '6:00 PM – 7:30 PM — Communion Service' },
  { day: 'Friday', time: '6:00 PM – 7:30 PM — Fast & Prayers Service' },
  { day: 'Thursday', time: "10:00 AM – 12:00 PM — Women's Fast & Prayer" },
];

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/sermons', label: 'Watch Sermons' },
  { href: '/ministries', label: 'Ministries' },
  { href: '/giving', label: 'Give Online' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white">
      {/* CTA Band */}
      <div className="bg-gold-500 py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-bold text-white mb-3">
            You Are Welcome Here
          </h2>
          <p className="text-gold-100 mb-6 text-lg">
            Join our family this Sunday — in-person or online. Everyone is welcome.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/sermons" className="btn-navy text-sm">
              Watch Online
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white hover:bg-white hover:text-gold-600 font-semibold px-6 py-3 rounded-full transition-all duration-200 inline-flex items-center gap-2 text-sm"
            >
              Plan a Visit
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5 mb-5">
            <div className="bg-gold-500 p-2 rounded-xl">
              <Church className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-serif font-bold text-xl text-white">Fulfilling Word Int'l Church</span>
              <p className="text-xs text-gold-400">God watches over His word</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            A vibrant, Christ-centered community committed to faith, hope, and love.
            We exist to glorify God and make disciples of all nations.
          </p>
          {/* Social */}
          <div className="flex gap-3">
            {[
              { icon: Facebook, href: '#', label: 'Facebook' },
              { icon: Youtube, href: '#', label: 'YouTube' },
              { icon: Instagram, href: '#', label: 'Instagram' },
              { icon: Twitter, href: '#', label: 'Twitter' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-gold-500 text-gray-400 hover:text-white transition-all duration-200"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-white mb-5 text-lg">Quick Links</h3>
          <ul className="space-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-gray-400 hover:text-gold-400 text-sm transition-colors duration-200 flex items-center gap-1.5"
                >
                  <span className="text-gold-500">›</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Service Times */}
        <div>
          <h3 className="font-semibold text-white mb-5 text-lg">Service Times</h3>
          <ul className="space-y-3">
            {serviceSchedule.map((s, i) => (
              <li key={i} className="text-sm">
                <span className="text-gold-400 font-semibold block">{s.day}</span>
                <span className="text-gray-400">{s.time}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold text-white mb-5 text-lg">Find Us</h3>
          <ul className="space-y-4">
            <li className="flex gap-3 items-start">
              <MapPin className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
              <span className="text-gray-400 text-sm">
                123 Grace Avenue<br />
                City, State 00000
              </span>
            </li>
            <li className="flex gap-3 items-center">
              <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
              <a href="tel:+10000000000" className="text-gray-400 hover:text-gold-400 text-sm transition-colors">
                +1 (000) 000-0000
              </a>
            </li>
            <li className="flex gap-3 items-center">
              <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
              <a href="mailto:hello@florchurch.org" className="text-gray-400 hover:text-gold-400 text-sm transition-colors">
                hello@florchurch.org
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 px-4 py-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-gray-500">
          <p>© {year} Fulfilling Word Int'l Church. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-gold-400 transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
