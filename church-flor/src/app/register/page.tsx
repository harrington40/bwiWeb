'use client';

import { useState } from 'react';
import Link from 'next/link';
import { UserPlus, CheckCircle, BookOpen } from 'lucide-react';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'register', name: name.trim(), email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Registration failed. Please try again.');
      } else {
        setDone(true);
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 flex items-center justify-center px-4 pt-20 pb-12">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        {done ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-navy-900 mb-3">Request Submitted!</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Thank you, <strong className="text-navy-900">{name}</strong>. Your membership access request has been received.
              The admin team will review and approve your account shortly. You will be able to sign in once approved.
            </p>
            <div className="space-y-3">
              <Link href="/education" className="btn-primary w-full justify-center">
                <BookOpen className="w-4 h-4" />
                Try signing in
              </Link>
              <Link href="/" className="block text-center text-gray-400 text-sm hover:text-teal-600 transition-colors">
                ← Back to homepage
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <UserPlus className="w-8 h-8 text-teal-600" />
              </div>
              <h1 className="font-serif text-2xl font-bold text-navy-900">Request Member Access</h1>
              <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                Fill in your details below. A church admin will approve your account and you will be notified.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-field"
                  placeholder="Your full name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field"
                  placeholder="your@email.com"
                  required
                  autoComplete="email"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full justify-center text-base disabled:opacity-50"
              >
                <UserPlus className="w-4 h-4" />
                {loading ? 'Submitting…' : 'Submit Request'}
              </button>
            </form>

            <p className="text-center mt-5 text-sm text-gray-400">
              Already have an account?{' '}
              <Link href="/education" className="text-teal-600 font-semibold hover:underline">
                Sign in here
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
