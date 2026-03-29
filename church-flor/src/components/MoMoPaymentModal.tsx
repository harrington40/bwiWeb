'use client';

import { useState, useEffect, useRef } from 'react';
import {
  X,
  Smartphone,
  CheckCircle,
  XCircle,
  Loader2,
  AlertCircle,
} from 'lucide-react';

type PaymentState = 'idle' | 'initiating' | 'pending' | 'success' | 'failed' | 'error';

interface StatusResponse {
  status?: 'PENDING' | 'SUCCESSFUL' | 'FAILED';
  financialTransactionId?: string | null;
  error?: string;
}

interface InitiateResponse {
  referenceId?: string;
  error?: string;
}

const COUNTRY_CODES = [
  { code: '+233', flag: '🇬🇭', name: 'Ghana' },
  { code: '+256', flag: '🇺🇬', name: 'Uganda' },
  { code: '+237', flag: '🇨🇲', name: 'Cameroon' },
  { code: '+225', flag: '🇨🇮', name: "Côte d'Ivoire" },
  { code: '+260', flag: '🇿🇲', name: 'Zambia' },
  { code: '+234', flag: '🇳🇬', name: 'Nigeria' },
  { code: '+254', flag: '🇰🇪', name: 'Kenya' },
  { code: '+27',  flag: '🇿🇦', name: 'South Africa' },
  { code: '+251', flag: '🇪🇹', name: 'Ethiopia' },
  { code: '+255', flag: '🇹🇿', name: 'Tanzania' },
  { code: '+243', flag: '🇨🇩', name: 'DR Congo' },
  { code: '+250', flag: '🇷🇼', name: 'Rwanda' },
];

const MAX_POLLS = 20; // 20 × 3 s = 60 s timeout
const POLL_INTERVAL_MS = 3000;

interface Props {
  amount: number;
  currency: string;
  currencySymbol: string;
  fund: string;
  onClose: () => void;
}

export default function MoMoPaymentModal({
  amount,
  currency,
  currencySymbol,
  fund,
  onClose,
}: Props) {
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+233');
  const [payState, setPayState] = useState<PaymentState>('idle');
  const [referenceId, setReferenceId] = useState('');
  const [errMsg, setErrMsg] = useState('');
  const pollCountRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Clear interval on unmount
  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  // Polling effect — runs whenever we enter 'pending' state
  useEffect(() => {
    if (payState !== 'pending' || !referenceId) return;

    pollCountRef.current = 0;
    timerRef.current = setInterval(async () => {
      pollCountRef.current += 1;

      if (pollCountRef.current > MAX_POLLS) {
        clearInterval(timerRef.current!);
        setPayState('failed');
        setErrMsg('Payment timed out. Please try again.');
        return;
      }

      try {
        const res = await fetch(`/api/momo/status/${referenceId}`);
        const data: StatusResponse = await res.json();

        if (data.status === 'SUCCESSFUL') {
          clearInterval(timerRef.current!);
          setPayState('success');
          // Record donation
          fetch('/api/donations', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount, currency, currencySymbol, fund, frequency: 'One-time', phone }),
          }).catch(() => {});
        } else if (data.status === 'FAILED') {
          clearInterval(timerRef.current!);
          setPayState('failed');
          setErrMsg('Your payment was declined. Please check your PIN or balance and try again.');
        }
        // PENDING: keep polling
      } catch {
        // Transient network error — keep polling silently
      }
    }, POLL_INTERVAL_MS);

    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [payState, referenceId]);

  async function handleSendRequest() {
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      setErrMsg('Please enter a valid mobile number.');
      return;
    }

    // Build full MSISDN: strip leading 0 then prepend country code digits
    const msisdn = countryCode.replace('+', '') + digits.replace(/^0+/, '');

    setPayState('initiating');
    setErrMsg('');

    try {
      const res = await fetch('/api/momo/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: msisdn, amount: amount.toString(), currency, fund }),
      });
      const data: InitiateResponse = await res.json();

      if (!res.ok || !data.referenceId) {
        throw new Error(data.error ?? 'Failed to initiate payment. Please try again.');
      }

      setReferenceId(data.referenceId);
      setPayState('pending');
    } catch (err: unknown) {
      setPayState('error');
      setErrMsg(err instanceof Error ? err.message : 'Payment initiation failed.');
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-xl">
              <Smartphone className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <h2 className="font-bold text-white text-lg leading-tight">MTN Mobile Money</h2>
              <p className="text-yellow-100 text-xs">Secure MoMo Giving</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-white/20 text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Amount summary strip */}
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <div>
            <p className="text-gray-500 text-xs">Giving to</p>
            <p className="font-medium text-gray-800 text-sm">{fund}</p>
          </div>
          <div className="text-right">
            <p className="text-gray-500 text-xs">Amount</p>
            <p className="font-bold text-2xl text-navy-900">
              {currencySymbol}
              {amount.toLocaleString()}{' '}
              <span className="text-gray-400 text-sm font-normal">{currency}</span>
            </p>
          </div>
        </div>

        <div className="p-6">
          {/* ── IDLE: enter phone ── */}
          {payState === 'idle' && (
            <>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                Enter your MTN MoMo registered phone number. A USSD push notification will be
                sent to your phone to confirm the payment.
              </p>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mobile Number
              </label>
              <div className="flex gap-2 mb-1">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="input-field w-40 flex-shrink-0"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.code} {c.name}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  placeholder="24 123 4567"
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value); setErrMsg(''); }}
                  className="input-field flex-1"
                  autoFocus
                  autoComplete="tel-national"
                />
              </div>

              {errMsg && (
                <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  {errMsg}
                </p>
              )}

              <button
                onClick={handleSendRequest}
                className="btn-primary w-full justify-center py-4 text-base mt-5"
              >
                <Smartphone className="w-5 h-5" />
                Send MoMo Request
              </button>
              <p className="text-center text-xs text-gray-400 mt-3">
                By proceeding you consent to a charge of{' '}
                <strong>
                  {currencySymbol}{amount.toLocaleString()} {currency}
                </strong>{' '}
                on your MoMo wallet.
              </p>
            </>
          )}

          {/* ── INITIATING ── */}
          {payState === 'initiating' && (
            <div className="text-center py-10">
              <Loader2 className="w-12 h-12 animate-spin text-yellow-500 mx-auto mb-4" />
              <p className="font-semibold text-gray-800">Connecting to MTN MoMo…</p>
              <p className="text-gray-400 text-sm mt-1">Sending payment request</p>
            </div>
          )}

          {/* ── PENDING: waiting for phone confirmation ── */}
          {payState === 'pending' && (
            <div className="text-center py-6">
              <div className="relative w-20 h-20 mx-auto mb-5">
                <Loader2 className="absolute inset-0 w-20 h-20 animate-spin text-yellow-400" />
                <Smartphone className="absolute inset-0 m-auto w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="font-bold text-navy-900 text-xl mb-2">Check Your Phone!</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 max-w-xs mx-auto">
                A USSD request has been sent. Approve the{' '}
                <strong>
                  {currencySymbol}{amount.toLocaleString()} {currency}
                </strong>{' '}
                payment by entering your MoMo PIN.
              </p>
              <div className="bg-yellow-50 border border-yellow-100 rounded-xl px-4 py-3 text-xs text-yellow-800 leading-relaxed">
                📱 You should receive the prompt within 15–30 seconds.<br/>
                Do not close this window.
              </div>
              <p className="text-gray-400 text-xs mt-4">
                Waiting for confirmation… ({pollCountRef.current}/{MAX_POLLS})
              </p>
            </div>
          )}

          {/* ── SUCCESS ── */}
          {payState === 'success' && (
            <div className="text-center py-6">
              <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-5">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
              <h3 className="font-bold text-green-800 text-2xl mb-2">Payment Received! 🎉</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-2">
                Thank you for your generous gift of{' '}
                <strong>
                  {currencySymbol}{amount.toLocaleString()} {currency}
                </strong>.
              </p>
              <p className="text-gray-400 text-xs mb-6">
                A confirmation SMS has been sent to your MoMo number. May God bless your giving!
              </p>
              <button onClick={onClose} className="btn-primary w-full justify-center py-3">
                Done — God bless you!
              </button>
            </div>
          )}

          {/* ── FAILED / ERROR ── */}
          {(payState === 'failed' || payState === 'error') && (
            <div className="text-center py-6">
              <div className="bg-red-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-5">
                <XCircle className="w-12 h-12 text-red-400" />
              </div>
              <h3 className="font-bold text-red-700 text-xl mb-2">Payment Failed</h3>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed max-w-xs mx-auto">
                {errMsg || 'Something went wrong. Please check your balance and try again.'}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 bg-gray-100 text-gray-700 font-medium py-3 rounded-xl hover:bg-gray-200 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={() => { setPayState('idle'); setErrMsg(''); setPhone(''); }}
                  className="flex-1 btn-primary justify-center py-3 text-sm"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
