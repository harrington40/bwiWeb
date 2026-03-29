import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Heart,
  Shield,
  Lock,
  CreditCard,
  Smartphone,
  Building,
  ArrowRight,
  CheckCircle,
  Globe,
  Send,
} from 'lucide-react';
import GivingForm from '@/components/GivingForm';

export const metadata: Metadata = {
  title: 'Give Online',
  description:
    "Support the mission of Fulfilling Word Int'l Church through secure online giving. Every gift makes an eternal difference.",
};

const givingOptions = [
  {
    amount: '$25',
    label: 'Seed a Life',
    icon: '🌱',
    description: 'Helps provide one family with groceries through our community outreach.',
  },
  {
    amount: '$50',
    label: 'Equip a Child',
    icon: '📖',
    description: "Funds Sunday School materials and activities for children's ministry.",
  },
  {
    amount: '$100',
    label: 'Support Missions',
    icon: '✈️',
    description: 'Contributes to our local and international missionary support fund.',
  },
  {
    amount: '$250',
    label: 'Transform a Family',
    icon: '🏡',
    description: 'Sponsors a struggling family with food, counseling, and community care.',
  },
];

const impactStats = [
  { value: '500+', label: 'Families fed monthly through our food bank' },
  { value: '12', label: 'Missionaries supported globally and locally' },
  { value: '200+', label: 'Children in our free tutoring program' },
  { value: '$1.2M', label: 'Invested in community projects in 2025' },
];

const givingMethods = [
  {
    icon: Smartphone,
    title: 'MTN Mobile Money',
    description: 'Give instantly using MTN MoMo. Enter your number above, receive a USSD prompt on your phone, enter your PIN. Done.',
    color: 'bg-yellow-50 text-yellow-600',
  },
  {
    icon: CreditCard,
    title: 'Airtel Money',
    description: 'Airtel Money users can give via direct transfer to our registered merchant number. Contact the office for details.',
    color: 'bg-red-50 text-red-600',
  },
  {
    icon: Building,
    title: 'Bank Transfer',
    description: 'Direct bank deposit. Request our banking details through the contact form and we will respond within 24 hours.',
    color: 'bg-purple-50 text-purple-600',
  },
];

export default function GivingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center justify-center px-4 bg-gradient-to-br from-navy-950 via-navy-800 to-navy-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-80 h-80 bg-gold-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-blue-400 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 text-center max-w-3xl mt-20">
          <div className="bg-gold-500/20 border border-gold-500/30 text-gold-300 text-sm font-medium px-4 py-2 rounded-full inline-block mb-8">
            2 Corinthians 9:7 — God loves a cheerful giver
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            Give to the Mission
          </h1>
          <p className="text-white/70 text-xl leading-relaxed mb-8">
            Your generosity changes lives. Every dollar given to Fulfilling Word Int'l Church
            goes directly into worship, discipleship, and community transformation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#give-now" className="btn-primary text-base px-8 py-4">
              <Heart className="w-5 h-5" />
              Give Now
            </a>
            <a href="#impact" className="btn-outline text-base px-8 py-4">
              See Your Impact
            </a>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <div className="bg-white border-b border-gray-100 py-4 px-4">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-8 text-sm text-gray-500">
          {[
            { icon: Shield, text: 'SSL Encrypted & Secure' },
            { icon: Lock, text: '100% Transparent Accounting' },
            { icon: CheckCircle, text: 'Registered Non-Profit' },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-green-600">
              <Icon className="w-4 h-4" />
              <span className="font-medium">{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Give Now Section */}
      <section id="give-now" className="section-pad px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — Give Form (client component with MoMo) */}
          <div>
            <GivingForm />
          </div>

          {/* Right — Impact Stories */}
          <div>
            <span className="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-3 block">
              Your Gift at Work
            </span>
            <h2 className="section-heading mb-8">What Your Gift Does</h2>
            <div className="space-y-5">
              {givingOptions.map((option) => (
                <div key={option.amount} className="flex gap-5 p-5 border border-gray-100 rounded-2xl hover:border-gold-200 hover:shadow-sm transition-all duration-200">
                  <div className="text-3xl flex-shrink-0">{option.icon}</div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-bold text-gold-500 text-xl">{option.amount}</span>
                      <span className="font-serif font-semibold text-navy-900">{option.label}</span>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">{option.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section id="impact" className="bg-navy-950 section-pad px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-gold-400 font-semibold text-sm uppercase tracking-widest mb-3 block">
              Your Impact in 2025
            </span>
            <h2 className="font-serif text-4xl font-bold text-white">
              Generosity in Action
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-serif text-5xl font-bold text-gold-400 mb-3">{stat.value}</div>
                <p className="text-white/70 text-sm leading-relaxed">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ways to Give */}
      <section className="section-pad px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="section-heading">Other Ways to Give</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {givingMethods.map((method) => (
              <div key={method.title} className="card p-6">
                <div className={`${method.color} w-12 h-12 rounded-xl flex items-center justify-center mb-5`}>
                  <method.icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-navy-900 text-xl mb-3">{method.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{method.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USA Giving Section */}
      <section className="section-pad px-4 bg-gradient-to-br from-teal-50 to-navy-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 text-xs font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-widest">
              <Globe className="w-4 h-4" />
              Giving from the USA
            </div>
            <h2 className="section-heading mb-4">Send Your Gift from the United States</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              If you are based in the USA, you can give securely and instantly via PayPal or Remitly.
              Both methods are safe, fast, and low-cost.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* PayPal */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100">
              <div className="h-2 bg-gradient-to-r from-[#003087] to-[#009cde]" />
              <div className="p-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#003087] flex items-center justify-center shadow-md flex-shrink-0">
                    <span className="text-white font-bold text-xl tracking-tight">P</span>
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-navy-900 text-xl">PayPal</h3>
                    <p className="text-teal-600 text-sm font-semibold">Fast &amp; Secure Online Giving</p>
                  </div>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">
                  Send your gift directly from your PayPal account or debit/credit card.
                  No account required — choose &ldquo;Pay as Guest&rdquo; at checkout.
                </p>
                <div className="bg-blue-50 rounded-xl p-4 mb-6">
                  <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-1">PayPal Email</p>
                  <p className="text-navy-900 font-bold text-base">giving@florchurch.org</p>
                </div>
                <a
                  href="https://www.paypal.com/donate"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 w-full justify-center bg-[#003087] hover:bg-[#002070] text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200"
                >
                  <Globe className="w-4 h-4" />
                  Give via PayPal
                </a>
              </div>
            </div>

            {/* Remitly */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100">
              <div className="h-2 bg-gradient-to-r from-[#00b2a9] to-[#0066cc]" />
              <div className="p-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#00b2a9] flex items-center justify-center shadow-md flex-shrink-0">
                    <Send className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-navy-900 text-xl">Remitly</h3>
                    <p className="text-teal-600 text-sm font-semibold">International Bank Transfer</p>
                  </div>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">
                  Remitly lets you send money directly to our bank account from any US bank or debit card.
                  Your first transfer is free — great exchange rates, delivered same day.
                </p>
                <div className="bg-teal-50 rounded-xl p-4 mb-6 space-y-2">
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-0.5">Recipient Name</p>
                    <p className="text-navy-900 font-bold text-sm">Fulfilling Word Int'l Church</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-0.5">Reference</p>
                    <p className="text-navy-900 font-bold text-sm">Your Name + &ldquo;Tithe&rdquo; or &ldquo;Offering&rdquo;</p>
                  </div>
                </div>
                <a
                  href="https://www.remitly.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 w-full justify-center bg-[#00b2a9] hover:bg-[#009990] text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200"
                >
                  <Send className="w-4 h-4" />
                  Send via Remitly
                </a>
              </div>
            </div>
          </div>

          <p className="text-center text-gray-400 text-xs mt-8">
            Questions about giving from abroad? <a href="/contact" className="text-teal-600 hover:underline font-medium">Contact us</a> and we will assist you.
          </p>
        </div>
      </section>

      {/* Transparency section */}
      <section className="bg-gray-50 section-pad px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Shield className="w-12 h-12 text-green-500 mx-auto mb-5" />
          <h2 className="section-heading mb-5">Financial Accountability</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            We are fully committed to financial transparency. Our church finances
            are audited annually by an independent accounting firm, and our
            annual financial report is available to all members.
          </p>
          <Link href="/contact" className="btn-navy">
            Request Annual Report
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
