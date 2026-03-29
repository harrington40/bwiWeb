'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Church } from 'lucide-react';
import clsx from 'clsx';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/ministries', label: 'Ministries' },
  { href: '/sermons', label: 'Sermons' },
  { href: '/giving', label: 'Give' },
  { href: '/organization', label: 'Org Chart' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
          : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="bg-teal-500 p-2 rounded-xl group-hover:bg-teal-600 transition-colors">
            <Church className="w-5 h-5 text-white" />
          </div>
          <div className="leading-tight">
            <span
              className={clsx(
                'font-serif font-bold text-xl transition-colors',
                scrolled ? 'text-navy-900' : 'text-white'
              )}
            >
              Fulfilling Word Int'l Church
            </span>
            <p
              className={clsx(
                'text-xs transition-colors',
                scrolled ? 'text-teal-500' : 'text-teal-300'
              )}
            >
              God watches over His word — Jer 1:12
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                pathname === link.href
                  ? 'bg-teal-500 text-white shadow-md'
                  : scrolled
                  ? 'text-gray-700 hover:text-teal-600 hover:bg-teal-50'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/giving"
            className="ml-4 btn-primary text-sm py-2.5 px-5"
          >
            Give Online
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={clsx(
            'md:hidden p-2 rounded-xl transition-colors',
            scrolled
              ? 'text-navy-900 hover:bg-gray-100'
              : 'text-white hover:bg-white/10'
          )}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={clsx(
          'md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md shadow-xl border-t border-gray-100 transition-all duration-300 overflow-hidden',
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <nav className="px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                'px-4 py-3 rounded-xl text-sm font-medium transition-all',
                pathname === link.href
                  ? 'bg-teal-50 text-teal-600 font-semibold'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-teal-600'
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/giving"
            className="mt-2 btn-primary justify-center text-sm"
          >
            Give Online
          </Link>
        </nav>
      </div>
    </header>
  );
}
