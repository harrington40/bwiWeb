"use client";

import { useState } from "react";
import {
  Phone, ShoppingBag, CalendarDays, TrendingUp, TrendingDown,
  Clock, Flame, ChefHat, Users, Star, DollarSign, Zap,
  PhoneCall, CheckCircle, AlertCircle, ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { useLiveSessions } from "../../lib/hooks/useLiveSessions.js";

// ── Static data ───────────────────────────────────────────────────────────────

const KPI = [
  { label: "Calls Handled",   value: "84",    sub: "+12 vs yesterday", trend: "up",   icon: Phone,       color: "#f59e0b", bg: "rgba(245,158,11,0.1)"  },
  { label: "Orders Today",    value: "137",   sub: "+23 vs yesterday", trend: "up",   icon: ShoppingBag, color: "#22c55e", bg: "rgba(34,197,94,0.1)"   },
  { label: "Revenue (Est.)",  value: "$3,942",sub: "+$680 vs avg",     trend: "up",   icon: DollarSign,  color: "#a78bfa", bg: "rgba(167,139,250,0.1)" },
  { label: "Avg Wait Time",   value: "1m 24s",sub: "-18s vs yesterday",trend: "down", icon: Clock,       color: "#fb923c", bg: "rgba(251,146,60,0.1)"  },
  { label: "AI Resolution",   value: "91%",   sub: "3 escalated today",trend: "up",   icon: Zap,         color: "#60a5fa", bg: "rgba(96,165,250,0.1)"  },
  { label: "CSAT Score",      value: "4.7",   sub: "from 62 ratings",  trend: "up",   icon: Star,        color: "#f472b6", bg: "rgba(244,114,182,0.1)" },
];

const LIVE_ORDERS = [
  { id: "341", channel: "phone", items: ["Margherita Pizza", "Garlic Bread", "Coke"], status: "preparing", mins: 8,  table: null,   name: "James T." },
  { id: "342", channel: "online",items: ["Pasta Carbonara", "Tiramisu"],              status: "preparing", mins: 12, table: null,   name: "Delivery #D81" },
  { id: "343", channel: "phone", items: ["Ribeye Steak", "Fries", "Red Wine"],        status: "new",       mins: 2,  table: "T-4",  name: "Elena K." },
  { id: "344", channel: "online",items: ["Caesar Salad", "Soup of the Day"],          status: "ready",     mins: 18, table: null,   name: "Pickup #P22" },
  { id: "345", channel: "phone", items: ["Burger & Fries", "Milkshake"],              status: "new",       mins: 1,  table: "T-7",  name: "Marcus W." },
];

const QUEUE_CALLS = [
  { phone: "+1 (212) 555-0182", wait: 38, intent: "Takeout order" },
  { phone: "+1 (646) 555-0277", wait: 12, intent: "Reservation request" },
  { phone: "+1 (917) 555-0341", wait: 65, intent: "Menu enquiry" },
];

const TOP_ITEMS = [
  { name: "Margherita Pizza",  count: 24, pct: 88 },
  { name: "Ribeye Steak",      count: 21, pct: 77 },
  { name: "Pasta Carbonara",   count: 18, pct: 66 },
  { name: "Caesar Salad",      count: 16, pct: 59 },
  { name: "Tiramisu",          count: 14, pct: 51 },
];

const HOURLY = [
  { h: "11", calls: 4,  orders: 6  },
  { h: "12", calls: 11, orders: 18 },
  { h: "13", calls: 14, orders: 22 },
  { h: "14", calls: 9,  orders: 15 },
  { h: "15", calls: 6,  orders: 10 },
  { h: "16", calls: 7,  orders: 12 },
  { h: "17", calls: 12, orders: 19 },
  { h: "18", calls: 18, orders: 28 },
  { h: "19", calls: 16, orders: 24 },
  { h: "20", calls: 13, orders: 20 },
  { h: "21", calls: 8,  orders: 13 },
];

const STATUS_META = {
  new:       { label: "New",       color: "#f59e0b", bg: "rgba(245,158,11,0.12)"  },
  preparing: { label: "Preparing", color: "#3b82f6", bg: "rgba(59,130,246,0.12)" },
  ready:     { label: "Ready",     color: "#22c55e", bg: "rgba(34,197,94,0.12)"  },
};

// ── Components ────────────────────────────────────────────────────────────────

function KpiCard({ label, value, sub, trend, icon: Icon, color, bg }) {
  const TIcon = trend === "up" ? TrendingUp : TrendingDown;
  const tColor = trend === "up" ? "#4ade80" : "#fb923c";
  return (
    <div className="rounded-xl border border-stone-800/50 p-4 flex items-start gap-3" style={{ background: "var(--bg-card)" }}>
      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: bg }}>
        <Icon size={16} style={{ color }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xl font-bold leading-none" style={{ color: "var(--text-main)" }}>{value}</div>
        <div className="text-[11px] mt-1" style={{ color: "var(--text-muted)" }}>{label}</div>
        <div className="flex items-center gap-1 mt-1">
          <TIcon size={9} style={{ color: tColor }} />
          <span className="text-[10px]" style={{ color: tColor }}>{sub}</span>
        </div>
      </div>
    </div>
  );
}

function OrderRow({ order }) {
  const meta = STATUS_META[order.status];
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-stone-800/40 last:border-0">
      <div>
        <span
          className="text-[9px] font-bold px-1.5 py-0.5 rounded"
          style={{ background: order.channel === "phone" ? "rgba(245,158,11,0.12)" : "rgba(96,165,250,0.12)",
                   color: order.channel === "phone" ? "#f59e0b" : "#60a5fa" }}
        >
          {order.channel === "phone" ? "📞" : "🌐"} {order.channel.toUpperCase()}
        </span>
      </div>
      <div className="text-[11px] font-semibold w-10 shrink-0" style={{ color: "var(--accent)" }}>#{order.id}</div>
      <div className="flex-1 min-w-0 text-[11px] truncate" style={{ color: "var(--text-main)" }}>
        {order.items.slice(0, 2).join(", ")}{order.items.length > 2 ? ` +${order.items.length - 2}` : ""}
      </div>
      <div className="text-[10px] truncate shrink-0 max-w-[80px]" style={{ color: "var(--text-muted)" }}>{order.name}</div>
      <div className="flex items-center gap-1 shrink-0">
        <Clock size={9} style={{ color: "var(--text-dim)" }} />
        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>{order.mins}m ago</span>
      </div>
      <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full shrink-0" style={{ background: meta.bg, color: meta.color }}>
        {meta.label}
      </span>
    </div>
  );
}

export default function DashboardPage() {
  const maxOrders = Math.max(...HOURLY.map(h => h.orders));
  const { active: aiActive, handoffs, sessions: allSessions } = useLiveSessions({ intervalMs: 5000 });

  // Merge real AI call queue into the displayed queue (prepend real sessions, keep demo ones for padding)
  const liveQueue = [
    ...aiActive.map((s, i) => ({
      phone:  s.callerMask,
      wait:   Math.floor((Date.now() - new Date(s.startedAt).getTime()) / 1000),
      intent: s.state === "collect_items" ? "Placing order" : s.state === "confirm_order" ? "Confirming order" : "AI handling",
    })),
    ...QUEUE_CALLS.slice(0, Math.max(0, 3 - aiActive.length)),
  ];

  return (
    <main className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(245,158,11,0.12)" }}>
            <ChefHat size={18} style={{ color: "var(--accent)" }} />
          </div>
          <div>
            <h1 className="text-lg font-bold" style={{ color: "var(--text-main)" }}>The Rustic Fork</h1>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} · Lunch & Dinner service
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-full font-semibold"
            style={{ background: "rgba(34,197,94,0.1)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.2)" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Dining Open
          </span>
          <span className="flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-full font-semibold"
            style={{ background: "rgba(245,158,11,0.1)", color: "var(--accent)", border: "1px solid rgba(245,158,11,0.2)" }}>
            <Flame size={10} />
            Kitchen Active
          </span>
        </div>
      </div>

      {/* KPI grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {KPI.map(k => <KpiCard key={k.label} {...k} />)}
      </div>

      {/* Middle row: Orders + Call queue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Live orders */}
        <div className="lg:col-span-2 rounded-xl border border-stone-800/50 overflow-hidden" style={{ background: "var(--bg-card)" }}>
          <div className="flex items-center justify-between px-4 py-3 border-b border-stone-800/50">
            <h2 className="text-sm font-semibold flex items-center gap-2" style={{ color: "var(--text-main)" }}>
              <ShoppingBag size={14} style={{ color: "var(--accent)" }} />
              Live Orders
              <span className="text-[10px] px-1.5 py-0.5 rounded-md font-normal"
                style={{ background: "rgba(245,158,11,0.1)", color: "var(--accent)" }}>
                {LIVE_ORDERS.length} active
              </span>
            </h2>
            <Link href="/dashboard/orders"
              className="flex items-center gap-1 text-[10px] font-medium transition-opacity hover:opacity-70"
              style={{ color: "var(--accent)" }}>
              View all <ArrowRight size={10} />
            </Link>
          </div>
          <div className="px-4 divide-y divide-stone-800/30">
            {LIVE_ORDERS.map(o => <OrderRow key={o.id} order={o} />)}
          </div>
        </div>

        {/* Call queue */}
        <div className="rounded-xl border border-stone-800/50 overflow-hidden" style={{ background: "var(--bg-card)" }}>
          <div className="flex items-center justify-between px-4 py-3 border-b border-stone-800/50">
            <h2 className="text-sm font-semibold flex items-center gap-2" style={{ color: "var(--text-main)" }}>
              <PhoneCall size={14} style={{ color: "#f59e0b" }} />
              Call Queue
              <span className="text-[10px] px-1.5 py-0.5 rounded-md"
                style={{ background: "rgba(245,158,11,0.1)", color: "var(--accent)" }}>
                {liveQueue.length}
              </span>
            </h2>
            <Link href="/dashboard/live"
              className="flex items-center gap-1 text-[10px] font-medium" style={{ color: "var(--accent)" }}>
              Manage <ArrowRight size={10} />
            </Link>
          </div>
          <div className="p-3 space-y-2">
            {liveQueue.map((c, i) => (
              <div key={i} className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-stone-800/40"
                style={{ background: "rgba(245,158,11,0.04)" }}>
                <Phone size={11} style={{ color: "#f59e0b" }} className="shrink-0 animate-pulse" />
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-medium truncate" style={{ color: "var(--text-main)" }}>{c.phone}</div>
                  <div className="text-[9px]" style={{ color: "var(--text-muted)" }}>{c.intent}</div>
                </div>
                <span className="text-[10px] font-mono shrink-0" style={{ color: c.wait > 60 ? "#f87171" : "var(--text-muted)" }}>
                  {c.wait}s
                </span>
              </div>
            ))}
            <Link href="/dashboard/live"
              className="block w-full text-center py-2 rounded-lg text-[11px] font-semibold transition-colors hover:opacity-90 mt-1"
              style={{ background: "var(--accent)", color: "#0c0a08" }}>
              Open Live Calls →
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom row: Top items + Hourly volume */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Top-selling items */}
        <div className="rounded-xl border border-stone-800/50 p-4" style={{ background: "var(--bg-card)" }}>
          <h2 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: "var(--text-main)" }}>
            <Star size={13} style={{ color: "var(--accent)" }} />
            Top Ordered Today
          </h2>
          <div className="space-y-2.5">
            {TOP_ITEMS.map((item, i) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="text-[10px] w-4 text-right shrink-0 font-bold" style={{ color: "var(--text-dim)" }}>{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between mb-1">
                    <span className="text-[11px] truncate" style={{ color: "var(--text-main)" }}>{item.name}</span>
                    <span className="text-[10px] font-semibold" style={{ color: "var(--accent)" }}>{item.count}x</span>
                  </div>
                  <div className="w-full h-1 rounded-full bg-stone-800">
                    <div className="h-full rounded-full" style={{ width: `${item.pct}%`, background: "var(--accent)" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hourly volume chart */}
        <div className="rounded-xl border border-stone-800/50 p-4" style={{ background: "var(--bg-card)" }}>
          <h2 className="text-sm font-semibold mb-1 flex items-center gap-2" style={{ color: "var(--text-main)" }}>
            <TrendingUp size={13} style={{ color: "#22c55e" }} />
            Hourly Volume
          </h2>
          <div className="flex items-center gap-3 mb-3">
            <span className="flex items-center gap-1 text-[10px]"><span className="w-2 h-2 rounded-sm inline-block" style={{ background: "var(--accent)" }} /> Orders</span>
            <span className="flex items-center gap-1 text-[10px]"><span className="w-2 h-2 rounded-sm inline-block bg-blue-500" /> Calls</span>
          </div>
          <div className="flex items-end gap-1 h-24">
            {HOURLY.map(h => (
              <div key={h.h} className="flex-1 flex flex-col items-center gap-0.5">
                <div className="w-full flex flex-col gap-0.5 justify-end" style={{ height: 80 }}>
                  <div
                    className="w-full rounded-sm"
                    style={{ height: `${(h.calls / maxOrders) * 70}%`, background: "#3b82f6", opacity: 0.7 }}
                  />
                  <div
                    className="w-full rounded-sm"
                    style={{ height: `${(h.orders / maxOrders) * 70}%`, background: "var(--accent)" }}
                  />
                </div>
                <span className="text-[8px]" style={{ color: "var(--text-dim)" }}>{h.h}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
