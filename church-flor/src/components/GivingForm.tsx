'use client';

import { useState } from 'react';
import { Smartphone, Lock } from 'lucide-react';
import MoMoPaymentModal from './MoMoPaymentModal';

const PRESET_AMOUNTS = [20, 50, 100, 200, 500, 1000];

const CURRENCIES = [
  { code: 'GHS', symbol: '₵',    name: 'Ghana Cedi' },
  { code: 'UGX', symbol: 'USh',  name: 'Uganda Shilling' },
  { code: 'XAF', symbol: 'FCFA', name: 'CFA Franc (CEMAC)' },
  { code: 'KES', symbol: 'KSh',  name: 'Kenya Shilling' },
  { code: 'NGN', symbol: '₦',    name: 'Nigerian Naira' },
  { code: 'TZS', symbol: 'TSh',  name: 'Tanzania Shilling' },
  { code: 'RWF', symbol: 'FRw',  name: 'Rwandan Franc' },
  { code: 'XOF', symbol: 'CFA',  name: 'CFA Franc (ECOWAS)' },
];

const FUNDS = [
  'General Fund (Where Most Needed)',
  'Missions & Outreach',
  'Building Fund',
  "Children's Ministry",
  'Youth Ministry',
  'Food Bank',
];

const FREQUENCIES = ['One-time', 'Monthly', 'Annually'];

export default function GivingForm() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(50);
  const [customAmount, setCustomAmount] = useState('');
  const [frequency, setFrequency] = useState('One-time');
  const [fund, setFund] = useState(FUNDS[0]);
  const [currency, setCurrency] = useState(CURRENCIES[0]);
  const [showModal, setShowModal] = useState(false);

  const finalAmount = customAmount
    ? Math.max(0, parseFloat(customAmount) || 0)
    : (selectedAmount ?? 0);

  const canPay = finalAmount > 0;

  return (
    <>
      <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest mb-3 block">
        Mobile Money Giving
      </span>
      <h2 className="section-heading mb-8">Make a Gift Today</h2>

      {/* Currency */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
        <select
          value={currency.code}
          onChange={(e) => {
            const found = CURRENCIES.find((c) => c.code === e.target.value);
            if (found) setCurrency(found);
          }}
          className="input-field"
        >
          {CURRENCIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.symbol} {c.name} ({c.code})
            </option>
          ))}
        </select>
      </div>

      {/* Preset amounts */}
      <div className="mb-2">
        <label className="block text-sm font-medium text-gray-700 mb-2">Select Amount</label>
        <div className="grid grid-cols-3 gap-3">
          {PRESET_AMOUNTS.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => { setSelectedAmount(amt); setCustomAmount(''); }}
              className={`border-2 font-bold text-center py-3 rounded-xl transition-all duration-150 text-sm ${
                selectedAmount === amt && !customAmount
                  ? 'border-teal-500 bg-teal-50 text-teal-700 shadow-sm'
                  : 'border-gray-200 text-gray-700 hover:border-teal-300'
              }`}
            >
              {currency.symbol}{amt.toLocaleString()}
            </button>
          ))}
        </div>
      </div>

      {/* Custom amount */}
      <div className="mb-6 mt-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Or enter a custom amount
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold select-none">
            {currency.symbol}
          </span>
          <input
            type="number"
            placeholder="0.00"
            min="1"
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value);
              setSelectedAmount(null);
            }}
            className="input-field pl-10"
          />
        </div>
      </div>

      {/* Frequency */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Giving Frequency</label>
        <div className="grid grid-cols-3 gap-3">
          {FREQUENCIES.map((freq) => (
            <button
              key={freq}
              type="button"
              onClick={() => setFrequency(freq)}
              className={`border-2 font-medium text-center py-2.5 rounded-xl transition-all text-sm ${
                frequency === freq
                  ? 'border-teal-500 bg-teal-50 text-teal-700 shadow-sm'
                  : 'border-gray-200 text-gray-600 hover:border-teal-300'
              }`}
            >
              {freq}
            </button>
          ))}
        </div>
      </div>

      {/* Fund designation */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Designate Your Gift (optional)
        </label>
        <select
          value={fund}
          onChange={(e) => setFund(e.target.value)}
          className="input-field"
        >
          {FUNDS.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
      </div>

      {/* Pay button */}
      <button
        type="button"
        disabled={!canPay}
        onClick={() => setShowModal(true)}
        className="btn-primary w-full justify-center text-base py-4 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Smartphone className="w-5 h-5" />
        Pay with MTN MoMo &nbsp;·&nbsp; {currency.symbol}
        {canPay ? finalAmount.toLocaleString() : '0'}
      </button>

      <div className="flex items-center justify-center gap-2 mt-3 text-xs text-gray-400">
        <Lock className="w-3.5 h-3.5" />
        Secure USSD push — we never store your PIN or MoMo credentials.
      </div>

      {/* MoMo Modal */}
      {showModal && canPay && (
        <MoMoPaymentModal
          amount={finalAmount}
          currency={currency.code}
          currencySymbol={currency.symbol}
          fund={fund}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
