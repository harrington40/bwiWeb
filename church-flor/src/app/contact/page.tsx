'use client';

import { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle, ShieldCheck } from 'lucide-react';

const EMAILJS_SERVICE_ID  = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID  ?? '';
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? '';
const EMAILJS_PUBLIC_KEY  = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY  ?? '';

type FormState = 'idle' | 'loading' | 'success' | 'error';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Our Address',
    lines: ['Garderville', 'Monrovia, Liberia'],
    accent: 'bg-gold-500',
    iconBg: 'bg-gold-100 text-gold-600',
    glow: 'from-gold-50/60',
  },
  {
    icon: Phone,
    title: 'Phone',
    lines: ['+231 (000) 000-000', 'Mon–Fri, 9 AM–5 PM'],
    href: 'tel:+231000000000',
    whatsapp: 'https://wa.me/231000000000',
    messenger: 'https://m.me/fulfillwordchurch',
    accent: 'bg-blue-500',
    iconBg: 'bg-blue-100 text-blue-600',
    glow: 'from-blue-50/60',
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['hello@florchurch.org', 'We reply within 24 hours'],
    href: 'mailto:hello@florchurch.org',
    accent: 'bg-teal-500',
    iconBg: 'bg-teal-100 text-teal-600',
    glow: 'from-teal-50/60',
  },
  {
    icon: Clock,
    title: 'Office Hours',
    lines: ['Mon–Fri: 9:00 AM – 5:00 PM', 'Sundays: 9:00 AM – 12:00 PM'],
    accent: 'bg-purple-500',
    iconBg: 'bg-purple-100 text-purple-600',
    glow: 'from-purple-50/60',
  },
];

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const formLoadTime = useRef<number>(0);

  useEffect(() => {
    formLoadTime.current = Date.now();
  }, []);

  function validate(data: FormData) {
    const errs: Record<string, string> = {};
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    if (!name) errs.name = 'Please enter your name.';
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = 'Please enter a valid email address.';
    if (!message || message.length < 10)
      errs.message = 'Message must be at least 10 characters.';
    return errs;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    // Honeypot check — if filled, silently fake success (don't reveal to bots)
    const honeypot = String(data.get('_hp') ?? '').trim();
    if (honeypot) {
      setFormState('success');
      formRef.current?.reset();
      return;
    }

    // Timing check — real humans take at least 3 seconds to fill a form
    const timeSinceLoad = Date.now() - formLoadTime.current;
    if (timeSinceLoad < 3000) {
      setFormState('success');
      formRef.current?.reset();
      return;
    }

    const errs = validate(data);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setFormState('loading');

    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? 'General Enquiry').trim();
    const message = String(data.get('message') ?? '').trim();

    // Always save to internal message store (works without EmailJS config)
    try {
      const saveRes = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'save',
          name,
          email,
          subject,
          message,
          _t: timeSinceLoad,
        }),
      });
      // If the server flagged this as spam/rate-limited, still show success to sender
      if (!saveRes.ok && saveRes.status === 429) {
        setFormState('success');
        formRef.current?.reset();
        return;
      }
    } catch {
      // Non-blocking — don't fail the form if internal save errors
    }

    try {
      if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
        // EmailJS not configured — still mark success since message was saved internally
        setFormState('success');
        formRef.current?.reset();
        return;
      }

      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      setFormState('success');
      formRef.current?.reset();
    } catch (err: unknown) {
      console.error('[EmailJS]', err);
      setFormState('error');
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[45vh] flex items-end pb-16 pt-32 px-4 bg-gradient-to-br from-navy-950 to-navy-800 overflow-hidden">
        <div className="absolute inset-0 opacity-5 text-white font-serif text-[30rem] leading-none flex items-center justify-center select-none">
          ✝
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="text-gold-400 font-semibold text-sm uppercase tracking-widest mb-3 block">
            We'd Love to Hear from You
          </span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight">
            Contact Us
          </h1>
          <p className="text-white/70 text-xl mt-5 max-w-2xl leading-relaxed">
            Have a question, prayer request, or want to plan a visit? Our team is
            here and always happy to connect.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-pad px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((item) => (
            <div
              key={item.title}
              className="relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden group transition-all duration-300 hover:-translate-y-1.5"
            >
              {/* Left accent bar */}
              <div className={`absolute left-0 top-5 bottom-5 w-[3px] ${item.accent} rounded-r-full transition-all duration-300 group-hover:top-3 group-hover:bottom-3`} />
              {/* Corner accent glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.glow} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none`} />

              {/* Icon badge */}
              <div className={`relative z-10 ${item.iconBg} w-14 h-14 rounded-2xl flex items-center justify-center mb-5 shadow-sm transition-transform duration-300 group-hover:scale-110`}>
                <item.icon className="w-7 h-7" />
              </div>

              <div className="relative z-10">
                <h3 className="font-serif font-bold text-navy-900 text-lg mb-2">{item.title}</h3>
                {item.href ? (
                  <a href={item.href} className="block text-sm leading-relaxed hover:text-gold-500 transition-colors">
                    <span className="font-medium text-gray-700">{item.lines[0]}</span>
                    <br />
                    <span className="text-gray-400 text-xs">{item.lines[1]}</span>
                  </a>
                ) : (
                  <p className="text-sm leading-relaxed">
                    <span className="font-medium text-gray-700">{item.lines[0]}</span>
                    <br />
                    <span className="text-gray-400 text-xs">{item.lines[1]}</span>
                  </p>
                )}
                {(item.whatsapp || item.messenger) && (
                  <div className="flex items-center gap-2 mt-3 flex-wrap">
                    {item.whatsapp && (
                      <a
                        href={item.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-full transition-colors shadow-sm"
                      >
                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                        WhatsApp
                      </a>
                    )}
                    {item.messenger && (
                      <a
                        href={item.messenger}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-full transition-colors shadow-sm"
                      >
                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.744 6.614 4.469 8.652V24l4.088-2.242c1.092.3 2.246.464 3.443.464 6.627 0 12-4.975 12-11.111S18.627 0 12 0zm1.191 14.963l-3.055-3.26-5.963 3.26L10.732 8l3.131 3.259L19.752 8l-6.561 6.963z"/></svg>
                        Messenger
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Main content: Form + Map */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <h2 className="section-heading mb-8">Send Us a Message</h2>

            {formState === 'success' ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                <CheckCircle className="w-14 h-14 text-green-500 mx-auto mb-4" />
                <h3 className="font-serif font-bold text-2xl text-green-800 mb-3">Message Received!</h3>
                <p className="text-green-700">
                  Thank you for reaching out. A member of our team will get back
                  to you within 24 hours.
                </p>
                <button
                  onClick={() => setFormState('idle')}
                  className="mt-6 btn-primary"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot — invisible to humans, visible to bots */}
                <div className="absolute left-[-9999px] top-0 h-0 overflow-hidden" aria-hidden="true">
                  <label htmlFor="_hp">Leave this field empty</label>
                  <input id="_hp" name="_hp" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. John Smith"
                      className={`input-field ${errors.name ? 'border-red-400 focus:ring-red-400' : ''}`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="john@example.com"
                      className={`input-field ${errors.email ? 'border-red-400 focus:ring-red-400' : ''}`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Phone Number (optional)
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+1 (000) 000-0000"
                    className="input-field"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Subject
                  </label>
                  <select id="subject" name="subject" className="input-field">
                    <option value="">Select a subject...</option>
                    <option>General Inquiry</option>
                    <option>Prayer Request</option>
                    <option>Plan a Visit</option>
                    <option>Membership</option>
                    <option>Ministries</option>
                    <option>Giving & Finance</option>
                    <option>Media & Sermons</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="How can we help you today?"
                    className={`input-field resize-none ${errors.message ? 'border-red-400 focus:ring-red-400' : ''}`}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.message}
                    </p>
                  )}
                </div>

                {formState === 'error' && (
                  <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-4 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    Something went wrong. Please try again or email us directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formState === 'loading'}
                  className="btn-primary w-full justify-center text-base py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {formState === 'loading' ? (
                    <>
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>

                {/* Security badge */}
                <p className="flex items-center justify-center gap-1.5 text-xs text-gray-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-500" />
                  Spam-protected &amp; SSL encrypted
                </p>
              </form>
            )}
          </div>

          {/* Map + Prayer CTA */}
          <div className="space-y-8">
            {/* Map placeholder */}
            <div>
              <h2 className="section-heading mb-6">Find Us</h2>
              <div className="rounded-2xl overflow-hidden shadow-md h-80 bg-gray-100 border border-gray-200">
                <iframe
                  title="Fulfilling Word Int'l Church — Garderville, Monrovia, Liberia"
                  src="https://maps.google.com/maps?q=Garderville,+Monrovia,+Liberia&output=embed&z=15"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex items-center justify-between mt-3">
                <p className="text-gray-500 text-sm flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-gold-500 flex-shrink-0" />
                  Garderville, Monrovia, Liberia
                </p>
                <a
                  href="https://www.google.com/maps/search/Garderville,+Monrovia,+Liberia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600 hover:text-teal-700 transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Get Directions
                </a>
              </div>
            </div>

            {/* Prayer Request Card */}
            <div className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-teal-900 rounded-2xl p-6 text-white overflow-hidden shadow-lg">
              {/* Decorative cross */}
              <div className="absolute right-4 top-4 opacity-5 font-serif text-[8rem] leading-none select-none">✝</div>
              {/* Edge accent */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-gold-400 to-teal-400 rounded-l-2xl" />
              <div className="relative z-10">
                <div className="bg-white/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6 text-gold-300" />
                </div>
                <h3 className="font-serif font-bold text-2xl mb-3">Submit a Prayer Request</h3>
                <p className="text-white/70 mb-5 text-sm leading-relaxed">
                  Our prayer team prays over every request submitted. Know that you
                  are not alone — we are standing with you in faith.
                </p>
                <a
                  href="mailto:prayer@florchurch.org"
                  className="bg-gold-500 hover:bg-gold-400 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors inline-flex items-center gap-2 text-sm shadow-md"
                >
                  <Mail className="w-4 h-4" />
                  prayer@florchurch.org
                </a>
              </div>
            </div>

            {/* Service times reminder */}
            <div className="relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 overflow-hidden group">
              {/* Top accent bar */}
              <div className="absolute top-0 left-6 right-6 h-[3px] bg-gradient-to-r from-gold-400 via-teal-400 to-gold-400 rounded-b-full" />
              <h3 className="font-serif font-bold text-navy-900 text-xl mb-5 mt-1">Join Us in Worship</h3>
              <div className="space-y-3">
                {[
                  { time: 'Sun  9–11 AM', name: 'Wisdom Service', dot: 'bg-gold-500' },
                  { time: 'Tue  6–7:30 PM', name: 'Communion Service', dot: 'bg-teal-500' },
                  { time: 'Fri  6–7:30 PM', name: 'Fast & Prayers Service', dot: 'bg-blue-500' },
                  { time: 'Thu  10 AM–12 PM', name: "Women's Fast & Prayer", dot: 'bg-pink-500' },
                ].map((service) => (
                  <div key={service.time} className="flex items-center gap-3 text-sm py-2 border-b border-gray-50 last:border-0">
                    <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${service.dot}`} />
                    <span className="font-semibold text-navy-900 min-w-[110px]">{service.time}</span>
                    <span className="text-gray-500">{service.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
