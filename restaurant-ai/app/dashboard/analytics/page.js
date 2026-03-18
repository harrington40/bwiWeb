"use client";

import { BarChart2, TrendingUp, Phone, Globe, Clock, Star, Users, DollarSign } from "lucide-react";

// ── Static mock data ──────────────────────────────────────────────────────────

const KPI = [
  { label: "Total Calls",       val: "312",  sub: "↑ 18% vs last week", icon: Phone,       color: "#f59e0b" },
  { label: "AI Resolved",       val: "87%",  sub: "272 of 312 calls",    icon: BarChart2,   color: "#4ade80" },
  { label: "Orders via Phone",  val: "194",  sub: "62% of total orders", icon: Phone,       color: "#a78bfa" },
  { label: "Online Orders",     val: "118",  sub: "38% of total orders", icon: Globe,       color: "#60a5fa" },
  { label: "Avg Call Duration", val: "1m 42s",sub: "↓ 12s AI efficiency",icon: Clock,       color: "#f59e0b" },
  { label: "Revenue",           val: "$8,420",sub: "↑ $940 vs last week", icon: DollarSign, color: "#4ade80" },
];

const HOURLY = [
  { h: "11", calls: 8,  orders: 6,  revenue: 220 },
  { h: "12", calls: 32, orders: 28, revenue: 940 },
  { h: "13", calls: 29, orders: 25, revenue: 860 },
  { h: "14", calls: 14, orders: 10, revenue: 340 },
  { h: "15", calls: 9,  orders: 7,  revenue: 220 },
  { h: "16", calls: 11, orders: 8,  revenue: 260 },
  { h: "17", calls: 21, orders: 17, revenue: 580 },
  { h: "18", calls: 44, orders: 38, revenue: 1280 },
  { h: "19", calls: 52, orders: 46, revenue: 1540 },
  { h: "20", calls: 48, orders: 40, revenue: 1340 },
  { h: "21", calls: 27, orders: 22, revenue: 740 },
  { h: "22", calls: 17, orders: 13, revenue: 440 },
];

const TOP_ITEMS = [
  { name: "8 oz Sirloin Steak",    orders: 62, revenue: 2108 },
  { name: "Pan-Seared Salmon",     orders: 55, revenue: 1430 },
  { name: "Mushroom Risotto",      orders: 48, revenue: 1056 },
  { name: "Truffle Fries",         orders: 94, revenue: 799  },
  { name: "Chocolate Lava Cake",   orders: 71, revenue: 781  },
  { name: "Crème Brûlée",         orders: 67, revenue: 603  },
  { name: "Brick Chicken",         orders: 39, revenue: 936  },
];

const DAILY = [
  { day: "Mon", calls: 38, orders: 28 },
  { day: "Tue", calls: 51, orders: 39 },
  { day: "Wed", calls: 44, orders: 33 },
  { day: "Thu", calls: 62, orders: 50 },
  { day: "Fri", calls: 89, orders: 72 },
  { day: "Sat", calls: 104,orders: 88 },
  { day: "Sun", calls: 91, orders: 75 },
];

const AI_INTENTS = [
  { intent: "Place Order",      count: 168, color: "#f59e0b" },
  { intent: "Reservation",      count: 52,  color: "#a78bfa" },
  { intent: "Menu Inquiry",     count: 41,  color: "#60a5fa" },
  { intent: "Hours / Location", count: 29,  color: "#4ade80" },
  { intent: "Order Status",     count: 14,  color: "#f87171" },
  { intent: "Other",            count: 8,   color: "#78716c" },
];

// ── Chart helpers ──────────────────────────────────────────────────────────────

const MAX_CALLS   = Math.max(...HOURLY.map(h => h.calls));
const MAX_ORDERS  = Math.max(...HOURLY.map(h => h.orders));
const MAX_REVENUE = Math.max(...HOURLY.map(h => h.revenue));
const MAX_DAILY   = Math.max(...DAILY.map(d => Math.max(d.calls, d.orders)));
const AI_TOTAL    = AI_INTENTS.reduce((a, i) => a + i.count, 0);
const TOP_MAX     = Math.max(...TOP_ITEMS.map(i => i.orders));

// ── Page ───────────────────────────────────────────────────────────────────────

export default function AnalyticsPage() {
  return (
    <main className="p-5 space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(96,165,250,0.1)" }}>
          <BarChart2 size={17} style={{ color: "#60a5fa" }} />
        </div>
        <div>
          <h1 className="text-lg font-bold" style={{ color: "var(--text-main)" }}>Analytics</h1>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>Performance · last 7 days</p>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2">
        {KPI.map(k => (
          <div key={k.label} className="rounded-xl border border-stone-800/40 p-3 space-y-1"
            style={{ background: "var(--bg-card)" }}>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-medium uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>{k.label}</span>
              <k.icon size={11} style={{ color: k.color }} />
            </div>
            <div className="text-xl font-black leading-none" style={{ color: "var(--text-main)" }}>{k.val}</div>
            <div className="text-[9px]" style={{ color: "var(--text-muted)" }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts row 1: Hourly volume + Daily breakdown */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

        {/* Hourly calls & orders */}
        <div className="xl:col-span-2 rounded-xl border border-stone-800/40 p-4" style={{ background: "var(--bg-card)" }}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold" style={{ color: "var(--text-main)" }}>Hourly Call & Order Volume</span>
            <div className="flex items-center gap-3 text-[9px]" style={{ color: "var(--text-muted)" }}>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm inline-block" style={{ background: "#f59e0b" }} />Calls</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm inline-block" style={{ background: "#3b82f6" }} />Orders</span>
            </div>
          </div>
          <div className="flex items-end gap-1.5 h-40">
            {HOURLY.map(h => (
              <div key={h.h} className="flex flex-col items-center gap-0.5 flex-1">
                <div className="flex items-end gap-0.5 w-full h-36">
                  <div className="flex-1 rounded-t transition-all hover:opacity-80"
                    style={{ height: `${(h.calls / MAX_CALLS) * 100}%`, background: "#f59e0b", minHeight: 2 }} />
                  <div className="flex-1 rounded-t transition-all hover:opacity-80"
                    style={{ height: `${(h.orders / MAX_ORDERS) * 100}%`, background: "#3b82f6", minHeight: 2 }} />
                </div>
                <span className="text-[8px]" style={{ color: "var(--text-dim)" }}>{h.h}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Day-of-week */}
        <div className="rounded-xl border border-stone-800/40 p-4" style={{ background: "var(--bg-card)" }}>
          <div className="text-xs font-semibold mb-4" style={{ color: "var(--text-main)" }}>Day-of-Week Volume</div>
          <div className="space-y-2">
            {DAILY.map(d => (
              <div key={d.day} className="flex items-center gap-2">
                <span className="text-[9px] w-6 font-mono" style={{ color: "var(--text-muted)" }}>{d.day}</span>
                <div className="flex-1 flex items-center gap-1">
                  <div className="h-3 rounded-full transition-all hover:opacity-80"
                    style={{ width: `${(d.calls / MAX_DAILY) * 100}%`, background: "var(--accent)", opacity: 0.85, minWidth: 4 }} />
                  <span className="text-[9px] tabular-nums" style={{ color: "var(--text-dim)" }}>{d.calls}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 text-[9px] flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
            <TrendingUp size={10} /> Fri–Sat peak · plan extra AI capacity
          </div>
        </div>
      </div>

      {/* Charts row 2: AI intents + Top items + Revenue bar */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

        {/* AI call intents */}
        <div className="rounded-xl border border-stone-800/40 p-4" style={{ background: "var(--bg-card)" }}>
          <div className="text-xs font-semibold mb-4" style={{ color: "var(--text-main)" }}>AI Call Intents</div>
          <div className="space-y-2.5">
            {AI_INTENTS.map(i => (
              <div key={i.intent}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px]" style={{ color: "var(--text-main)" }}>{i.intent}</span>
                  <span className="text-[9px] tabular-nums" style={{ color: "var(--text-muted)" }}>
                    {i.count} · {Math.round(i.count / AI_TOTAL * 100)}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-stone-800/60 overflow-hidden">
                  <div className="h-full rounded-full transition-all"
                    style={{ width: `${(i.count / AI_TOTAL) * 100}%`, background: i.color }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 px-3 py-2 rounded-lg text-[9px]"
            style={{ background: "rgba(245,158,11,0.06)", color: "#d97706" }}>
            ⚡ 87% AI resolution — no human transfer needed
          </div>
        </div>

        {/* Top selling items */}
        <div className="rounded-xl border border-stone-800/40 p-4" style={{ background: "var(--bg-card)" }}>
          <div className="text-xs font-semibold mb-4" style={{ color: "var(--text-main)" }}>Top Ordered Items</div>
          <div className="space-y-2.5">
            {TOP_ITEMS.map((item, idx) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="text-[9px] w-4 text-center font-bold"
                  style={{ color: idx < 3 ? "var(--accent)" : "var(--text-dim)" }}>
                  {idx + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] truncate mb-0.5" style={{ color: "var(--text-main)" }}>{item.name}</div>
                  <div className="h-1.5 rounded-full bg-stone-800/60 overflow-hidden">
                    <div className="h-full rounded-full"
                      style={{ width: `${(item.orders / TOP_MAX) * 100}%`, background: idx < 3 ? "var(--accent)" : "#57534e" }} />
                  </div>
                </div>
                <span className="text-[9px] tabular-nums shrink-0" style={{ color: "var(--text-muted)" }}>
                  x{item.orders}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue by hour sparkline + channel split */}
        <div className="rounded-xl border border-stone-800/40 p-4" style={{ background: "var(--bg-card)" }}>
          <div className="text-xs font-semibold mb-4" style={{ color: "var(--text-main)" }}>Revenue per Hour</div>
          <div className="flex items-end gap-1 h-28 mb-3">
            {HOURLY.map(h => (
              <div key={h.h} className="flex-1 flex flex-col items-center gap-0.5">
                <div className="w-full rounded-t hover:opacity-80 transition-opacity"
                  style={{ height: `${(h.revenue / MAX_REVENUE) * 100}%`, background: "linear-gradient(to top, #d97706, #f59e0b)", minHeight: 2 }} />
                <span className="text-[7px]" style={{ color: "var(--text-dim)" }}>{h.h}</span>
              </div>
            ))}
          </div>
          {/* Channel split */}
          <div className="space-y-2 mt-4">
            <div className="text-[10px] font-semibold mb-2" style={{ color: "var(--text-main)" }}>Order Channel Split</div>
            {[
              { label: "Phone (AI)", pct: 62, color: "var(--accent)" },
              { label: "Online",     pct: 38, color: "#60a5fa" },
            ].map(c => (
              <div key={c.label} className="flex items-center gap-2">
                <span className="text-[10px] w-20" style={{ color: "var(--text-muted)" }}>{c.label}</span>
                <div className="flex-1 h-2 rounded-full bg-stone-800/60 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${c.pct}%`, background: c.color }} />
                </div>
                <span className="text-[10px] tabular-nums w-8 text-right font-bold" style={{ color: c.color }}>{c.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
