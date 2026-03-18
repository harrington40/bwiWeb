"use client";

import { useState } from "react";
import {
  ShoppingBag, Phone, Globe, Clock, DollarSign, Search,
  ChevronDown, CheckCircle, XCircle, Eye, RefreshCw,
  AlertCircle, Printer, Filter, ArrowUpDown, Zap, Wifi, WifiOff,
} from "lucide-react";
import { useLiveSessions } from "../../../lib/hooks/useLiveSessions.js";

// ── Data ──────────────────────────────────────────────────────────────────────

const STATUSES = ["new", "preparing", "ready", "delivered", "cancelled"];

const STATUS_META = {
  new:       { label: "New",        color: "#f59e0b", bg: "rgba(245,158,11,0.12)"  },
  preparing: { label: "Preparing",  color: "#3b82f6", bg: "rgba(59,130,246,0.12)" },
  ready:     { label: "Ready",      color: "#22c55e", bg: "rgba(34,197,94,0.12)"  },
  delivered: { label: "Delivered",  color: "#6b7280", bg: "rgba(107,114,128,0.1)" },
  cancelled: { label: "Cancelled",  color: "#ef4444", bg: "rgba(239,68,68,0.1)"   },
};

let _oid = 300;
function mkOrder(status, channel, offset) {
  _oid++;
  const phoneOrders = [
    { name: "James Harrington",  phone: "+1 (212) 555-0182", items: [{ n: "Ribeye Steak", p: 32.99, q: 1 }, { n: "Red Wine", p: 8.99, q: 1 }, { n: "Garlic Bread", p: 5.99, q: 1 }]  },
    { name: "Sofia Patel",       phone: "+1 (646) 555-0277", items: [{ n: "Margherita Pizza", p: 14.99, q: 1 }, { n: "Coke", p: 3.49, q: 2 }] },
    { name: "Marcus Webb",       phone: "+1 (312) 555-0391", items: [{ n: "Burger & Fries", p: 13.99, q: 2 }, { n: "Milkshake", p: 5.99, q: 2 }] },
    { name: "Elena Kowalski",    phone: "+1 (713) 555-0567", items: [{ n: "Caesar Salad", p: 10.99, q: 1 }, { n: "Soup of the Day", p: 7.99, q: 1 }, { n: "Fresh Lemonade", p: 4.49, q: 1 }] },
    { name: "Rachel Kim",        phone: "+1 (617) 555-0299", items: [{ n: "Pasta Carbonara", p: 17.99, q: 1 }, { n: "Tiramisu", p: 8.99, q: 1 }] },
  ];
  const onlineOrders = [
    { name: "Delivery #D81", phone: "–", items: [{ n: "Margherita Pizza", p: 14.99, q: 2 }, { n: "Garlic Bread", p: 5.99, q: 1 }] },
    { name: "Pickup #P22",   phone: "–", items: [{ n: "Caesar Salad", p: 10.99, q: 1 }, { n: "Soup of the Day", p: 7.99, q: 1 }] },
    { name: "Delivery #D82", phone: "–", items: [{ n: "Burger & Fries", p: 13.99, q: 1 }, { n: "Chocolate Lava Cake", p: 9.99, q: 1 }] },
    { name: "Pickup #P23",   phone: "–", items: [{ n: "Ribeye Steak", p: 32.99, q: 1 }, { n: "House Red Wine", p: 8.99, q: 2 }] },
  ];
  const pool = channel === "phone" ? phoneOrders : onlineOrders;
  const src  = pool[(_oid - 300) % pool.length];
  const total = src.items.reduce((a, i) => a + i.p * i.q, 0);
  const now = new Date(Date.now() - offset * 60000);
  return {
    id: _oid,
    status,
    channel,
    name:  src.name,
    phone: src.phone,
    items: src.items,
    total,
    type: channel === "phone" ? (Math.random() > 0.5 ? "dine-in" : "takeout") : (Math.random() > 0.5 ? "delivery" : "pickup"),
    table: channel === "phone" && Math.random() > 0.5 ? `T-${Math.floor(Math.random() * 12) + 1}` : null,
    placedAt: now,
    notes: Math.random() > 0.7 ? "No onions please" : "",
    aiHandled: channel === "phone" && Math.random() > 0.3,
  };
}

const ALL_ORDERS = [
  mkOrder("new",       "phone",  2),
  mkOrder("new",       "online", 1),
  mkOrder("new",       "phone",  5),
  mkOrder("preparing", "phone",  12),
  mkOrder("preparing", "online", 9),
  mkOrder("preparing", "phone",  18),
  mkOrder("preparing", "online", 14),
  mkOrder("ready",     "phone",  25),
  mkOrder("ready",     "online", 22),
  mkOrder("delivered", "phone",  45),
  mkOrder("delivered", "online", 38),
  mkOrder("delivered", "phone",  60),
  mkOrder("cancelled", "phone",  70),
  mkOrder("cancelled", "online", 80),
];

function timeSince(d) {
  const m = Math.floor((Date.now() - d) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  return `${Math.floor(m / 60)}h ${m % 60}m ago`;
}

// ── Kanban column ─────────────────────────────────────────────────────────────

function KanbanColumn({ status, orders, onMove, onSelect }) {
  const meta = STATUS_META[status];
  return (
    <div className="flex flex-col rounded-xl border border-stone-800/50 overflow-hidden min-w-[220px] flex-1"
      style={{ background: "rgba(255,255,255,0.015)" }}>
      {/* Column header */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-stone-800/50"
        style={{ background: "var(--bg-card)" }}>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: meta.color }} />
          <span className="text-[11px] font-semibold" style={{ color: "var(--text-main)" }}>{meta.label}</span>
        </div>
        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
          style={{ background: meta.bg, color: meta.color }}>{orders.length}</span>
      </div>

      {/* Cards */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {orders.length === 0 && (
          <div className="text-center py-8 text-[10px]" style={{ color: "var(--text-dim)" }}>No orders</div>
        )}
        {orders.map(o => (
          <div key={o.id}
            onClick={() => onSelect(o)}
            className="order-card rounded-lg border border-stone-800/40 p-3 cursor-pointer hover:border-stone-700/60"
            style={{ background: "var(--bg-card)" }}>
            <div className="flex items-start justify-between gap-1 mb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold" style={{ color: meta.color }}>#{o.id}</span>
                <span className="text-[8px] px-1 py-0.5 rounded font-semibold"
                  style={{ background: o.channel === "phone" ? "rgba(245,158,11,0.1)" : "rgba(96,165,250,0.1)",
                           color: o.channel === "phone" ? "#f59e0b" : "#60a5fa" }}>
                  {o.channel === "phone" ? "📞" : "🌐"}
                </span>
                {o.aiHandled && <span className="text-[8px]" style={{ color: "#4ade80" }}>⚡</span>}
              </div>
              <span className="text-[9px]" style={{ color: "var(--text-dim)" }}>{timeSince(o.placedAt)}</span>
            </div>

            <div className="text-[11px] font-semibold mb-1 truncate" style={{ color: "var(--text-main)" }}>
              {o.name}
            </div>
            <div className="space-y-0.5 mb-2">
              {o.items.slice(0, 3).map((item, i) => (
                <div key={i} className="text-[10px] flex justify-between gap-1">
                  <span className="truncate" style={{ color: "var(--text-muted)" }}>{item.q > 1 ? `${item.q}× ` : ""}{item.n}</span>
                  <span className="shrink-0" style={{ color: "var(--text-dim)" }}>${(item.p * item.q).toFixed(2)}</span>
                </div>
              ))}
              {o.items.length > 3 && (
                <div className="text-[9px]" style={{ color: "var(--text-dim)" }}>+{o.items.length - 3} more</div>
              )}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold" style={{ color: "var(--accent)" }}>${o.total.toFixed(2)}</span>
              {o.table && <span className="text-[9px] px-1.5 py-0.5 rounded font-semibold"
                style={{ background: "rgba(167,139,250,0.1)", color: "#a78bfa" }}>🪑 {o.table}</span>}
              <span className="text-[9px] capitalize" style={{ color: "var(--text-dim)" }}>{o.type}</span>
            </div>

            {o.notes && (
              <div className="mt-1.5 px-2 py-1 rounded text-[9px]" style={{ background: "rgba(245,158,11,0.06)", color: "#d97706" }}>
                📝 {o.notes}
              </div>
            )}

            {/* Advance status btn */}
            {status !== "delivered" && status !== "cancelled" && (
              <div className="flex gap-1 mt-2">
                {status !== "cancelled" && (
                  <button
                    onClick={e => { e.stopPropagation(); onMove(o.id, "next"); }}
                    className="flex-1 py-1 rounded text-[9px] font-semibold transition-colors hover:opacity-80"
                    style={{ background: meta.bg, color: meta.color }}>
                    {status === "new" ? "→ Start Prep" : status === "preparing" ? "→ Mark Ready" : "→ Deliver"}
                  </button>
                )}
                {status === "new" && (
                  <button
                    onClick={e => { e.stopPropagation(); onMove(o.id, "cancel"); }}
                    className="px-2 py-1 rounded text-[9px] font-semibold hover:bg-red-900/30 transition-colors"
                    style={{ color: "#f87171" }}>
                    ✕
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Order detail panel ────────────────────────────────────────────────────────

function OrderDetail({ order, onClose, onMove }) {
  if (!order) return null;
  const meta = STATUS_META[order.status];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/50" onClick={onClose}>
      <div className="h-full w-96 border-l border-stone-800/60 overflow-y-auto"
        style={{ background: "var(--bg-card)" }}
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-800/50">
          <div>
            <div className="text-sm font-bold" style={{ color: "var(--text-main)" }}>Order #{order.id}</div>
            <div className="text-[10px]" style={{ color: "var(--text-muted)" }}>{timeSince(order.placedAt)}</div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: meta.bg, color: meta.color }}>{meta.label}</span>
            <button onClick={onClose} className="p-1.5 hover:bg-stone-800/60 rounded-lg" style={{ color: "var(--text-muted)" }}>✕</button>
          </div>
        </div>

        <div className="p-5 space-y-4">
          {/* Customer */}
          <div>
            <div className="text-[10px] uppercase tracking-wide mb-2" style={{ color: "var(--text-dim)" }}>Customer</div>
            <div className="text-sm font-semibold" style={{ color: "var(--text-main)" }}>{order.name}</div>
            {order.phone !== "–" && <div className="text-xs" style={{ color: "var(--text-muted)" }}>{order.phone}</div>}
            <div className="flex gap-2 mt-1">
              <span className="text-[9px] px-2 py-0.5 rounded font-semibold capitalize"
                style={{ background: "rgba(245,158,11,0.1)", color: "var(--accent)" }}>{order.type}</span>
              <span className="text-[9px] px-2 py-0.5 rounded font-semibold"
                style={{ background: order.channel === "phone" ? "rgba(245,158,11,0.1)" : "rgba(96,165,250,0.1)",
                         color: order.channel === "phone" ? "#f59e0b" : "#60a5fa" }}>
                {order.channel}
              </span>
              {order.aiHandled && <span className="text-[9px] px-2 py-0.5 rounded font-semibold"
                style={{ background: "rgba(34,197,94,0.1)", color: "#4ade80" }}>⚡ AI</span>}
            </div>
          </div>

          {/* Items */}
          <div>
            <div className="text-[10px] uppercase tracking-wide mb-2" style={{ color: "var(--text-dim)" }}>Order Items</div>
            <div className="space-y-2">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center justify-between gap-2 py-2 border-b border-stone-800/40 last:border-0">
                  <div>
                    <div className="text-sm" style={{ color: "var(--text-main)" }}>{item.n}</div>
                    <div className="text-[10px]" style={{ color: "var(--text-muted)" }}>Qty: {item.q} × ${item.p.toFixed(2)}</div>
                  </div>
                  <span className="font-semibold text-sm" style={{ color: "var(--accent)" }}>${(item.p * item.q).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between pt-2 font-bold">
              <span style={{ color: "var(--text-main)" }}>Total</span>
              <span style={{ color: "var(--accent)" }}>${order.total.toFixed(2)}</span>
            </div>
          </div>

          {order.notes && (
            <div className="px-3 py-2 rounded-lg text-sm" style={{ background: "rgba(245,158,11,0.06)", color: "#d97706" }}>
              📝 {order.notes}
            </div>
          )}

          {/* Actions */}
          {order.status !== "delivered" && order.status !== "cancelled" && (
            <button
              onClick={() => { onMove(order.id, "next"); onClose(); }}
              className="w-full py-2.5 rounded-xl text-sm font-bold transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)", color: "#0c0a08" }}>
              {order.status === "new" ? "→ Start Preparing" : order.status === "preparing" ? "→ Mark Ready" : "→ Mark Delivered"}
            </button>
          )}
          <button
            className="w-full py-2 rounded-xl text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-stone-800/60 transition-colors"
            style={{ color: "var(--text-muted)", border: "1px solid #3d3530" }}>
            <Printer size={13} /> Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────

const NEXT_STATUS = { new: "preparing", preparing: "ready", ready: "delivered" };

// ── AI Session Panel ──────────────────────────────────────────────────────────

function AiSessionsPanel() {
  const { sessions, status, lastUpdate, refresh } = useLiveSessions({ intervalMs: 4000 });

  if (sessions.length === 0) {
    return (
      <div className="rounded-xl border border-stone-800/40 px-4 py-8 text-center"
        style={{ background: "var(--bg-card)" }}>
        <Zap size={24} className="mx-auto mb-2" style={{ color: "var(--text-dim)" }} />
        <div className="text-sm" style={{ color: "var(--text-muted)" }}>No AI phone sessions yet</div>
        <div className="text-[11px] mt-1" style={{ color: "var(--text-dim)" }}>
          Sessions appear here when Twilio calls come in and are processed by the AI.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px]" style={{ color: "var(--text-muted)" }}>
          {sessions.length} session{sessions.length !== 1 ? "s" : ""}
          {" "}· {sessions.filter(s => s.status === "active").length} active
          {" "}· {sessions.filter(s => s.status === "completed").length} completed
        </span>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 text-[10px]"
            style={{ color: status === "live" ? "#4ade80" : "#f87171" }}>
            {status === "live" ? <Wifi size={9} /> : <WifiOff size={9} />}
            {status}
          </span>
          <button onClick={refresh} className="p-1 rounded hover:bg-stone-800/60" style={{ color: "var(--text-muted)" }}>
            <RefreshCw size={11} />
          </button>
        </div>
      </div>
      <div className="rounded-xl border border-stone-800/50 overflow-hidden" style={{ background: "var(--bg-card)" }}>
        <table className="w-full text-[11px]">
          <thead>
            <tr className="border-b border-stone-800/50">
              {["Caller", "State", "Status", "Items", "Total", "Fulfillment", "Turns", "Started"].map(h => (
                <th key={h} className="text-left px-3 py-2.5 font-semibold whitespace-nowrap"
                  style={{ color: "var(--text-muted)", background: "var(--bg-card2)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sessions.map(s => (
              <tr key={s.callSid} className="border-b border-stone-800/30 hover:bg-stone-800/20 transition-colors">
                <td className="px-3 py-2.5 font-mono" style={{ color: "var(--text-muted)" }}>{s.callerMask}</td>
                <td className="px-3 py-2.5">
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold"
                    style={{ background: "rgba(96,165,250,0.1)", color: "#60a5fa" }}>{s.state}</span>
                </td>
                <td className="px-3 py-2.5">
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold"
                    style={{
                      background: s.status === "active" ? "rgba(34,197,94,0.1)" : s.status === "handoff" ? "rgba(239,68,68,0.1)" : "rgba(107,114,128,0.1)",
                      color:      s.status === "active" ? "#4ade80"               : s.status === "handoff" ? "#f87171"              : "#6b7280",
                    }}>
                    {s.status}
                  </span>
                </td>
                <td className="px-3 py-2.5" style={{ color: "var(--text-main)" }}>{s.cart.itemCount}</td>
                <td className="px-3 py-2.5 font-semibold" style={{ color: "var(--accent)" }}>
                  {s.cart.total > 0 ? `$${s.cart.total.toFixed(2)}` : "–"}
                </td>
                <td className="px-3 py-2.5 capitalize" style={{ color: "var(--text-muted)" }}>{s.cart.fulfillment ?? "–"}</td>
                <td className="px-3 py-2.5" style={{ color: "var(--text-muted)" }}>{s.turnCount}</td>
                <td className="px-3 py-2.5" style={{ color: "var(--text-dim)" }}>
                  {new Date(s.startedAt).toLocaleTimeString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function OrdersPage() {
  const [orders,   setOrders]   = useState(ALL_ORDERS);
  const [view,     setView]     = useState("kanban"); // kanban | list
  const [filter,   setFilter]   = useState("all");    // all | phone | online
  const [selected, setSelected] = useState(null);
  const [search,   setSearch]   = useState("");
  const [tab,      setTab]      = useState("orders"); // orders | ai

  function moveOrder(id, action) {
    setOrders(prev => prev.map(o => {
      if (o.id !== id) return o;
      if (action === "cancel") return { ...o, status: "cancelled" };
      const next = NEXT_STATUS[o.status];
      return next ? { ...o, status: next } : o;
    }));
    if (selected?.id === id) setSelected(null);
  }

  const visible = orders.filter(o => {
    if (filter !== "all" && o.channel !== filter) return false;
    if (search && !o.name.toLowerCase().includes(search.toLowerCase()) && !String(o.id).includes(search)) return false;
    return true;
  });

  const counts = { new: 0, preparing: 0, ready: 0, delivered: 0, cancelled: 0 };
  orders.forEach(o => counts[o.status]++);
  const revenue = orders.filter(o => o.status !== "cancelled").reduce((a, b) => a + b.total, 0);

  const KANBAN_STATUSES = ["new", "preparing", "ready", "delivered"];

  return (
    <main className="p-5 space-y-4 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(34,197,94,0.1)" }}>
            <ShoppingBag size={17} style={{ color: "#4ade80" }} />
          </div>
          <div>
            <h1 className="text-lg font-bold" style={{ color: "var(--text-main)" }}>Orders</h1>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Phone + online orders · live kitchen board</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Tab switcher */}
          <div className="flex rounded-lg overflow-hidden border border-stone-800/60">
            {[{ id: "orders", label: "Kitchen Board" }, { id: "ai", label: "⚡ AI Sessions" }].map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className="px-3 py-1.5 text-[11px] font-medium transition-colors"
                style={{ background: tab === t.id ? "rgba(245,158,11,0.12)" : "transparent",
                         color: tab === t.id ? "var(--accent)" : "var(--text-muted)" }}>
                {t.label}
              </button>
            ))}
          </div>
          {tab === "orders" && (
            <div className="flex rounded-lg overflow-hidden border border-stone-800/60">
              {["kanban", "list"].map(v => (
                <button key={v} onClick={() => setView(v)}
                  className="px-3 py-1.5 text-[11px] font-medium capitalize transition-colors"
                  style={{ background: view === v ? "var(--accent)" : "transparent", color: view === v ? "#0c0a08" : "var(--text-muted)" }}>
                  {v}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Stat bar */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 shrink-0">
        {[
          { label: "New",       val: counts.new,       color: "#f59e0b" },
          { label: "Preparing", val: counts.preparing,  color: "#3b82f6" },
          { label: "Ready",     val: counts.ready,      color: "#22c55e" },
          { label: "Delivered", val: counts.delivered,  color: "#6b7280" },
          { label: "Cancelled", val: counts.cancelled,  color: "#ef4444" },
          { label: "Revenue",   val: `$${revenue.toFixed(0)}`, color: "var(--accent)" },
        ].map(s => (
          <div key={s.label} className="rounded-lg border border-stone-800/40 px-3 py-2 text-center"
            style={{ background: "var(--bg-card)" }}>
            <div className="text-base font-bold leading-none" style={{ color: s.color }}>{s.val}</div>
            <div className="text-[9px] mt-0.5" style={{ color: "var(--text-muted)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* AI Sessions tab */}
      {tab === "ai" && (
        <div className="flex-1 min-h-0 overflow-y-auto">
          <AiSessionsPanel />
        </div>
      )}

      {/* Kitchen board tab */}
      {tab === "orders" && (<>

      {/* Filters */}
      <div className="flex items-center gap-2 shrink-0 flex-wrap">
        <div className="relative">
          <Search size={11} className="absolute left-2 top-1/2 -translate-y-1/2" style={{ color: "var(--text-dim)" }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name / order #…"
            className="pl-7 pr-3 py-1.5 rounded-lg text-[11px] border outline-none w-48"
            style={{ background: "var(--bg-card)", borderColor: "#3d3530", color: "var(--text-main)" }} />
        </div>
        <div className="flex rounded-lg overflow-hidden border border-stone-800/60">
          {["all", "phone", "online"].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className="px-3 py-1.5 text-[11px] font-medium capitalize transition-colors"
              style={{ background: filter === f ? "rgba(245,158,11,0.12)" : "transparent",
                       color: filter === f ? "var(--accent)" : "var(--text-muted)" }}>
              {f === "phone" ? "📞 Phone" : f === "online" ? "🌐 Online" : "All"}
            </button>
          ))}
        </div>
      </div>

      {/* Board / List */}
      {view === "kanban" ? (
        <div className="flex gap-3 overflow-x-auto pb-2 flex-1 min-h-0">
          {KANBAN_STATUSES.map(st => (
            <KanbanColumn
              key={st}
              status={st}
              orders={visible.filter(o => o.status === st)}
              onMove={moveOrder}
              onSelect={setSelected}
            />
          ))}
        </div>
      ) : (
        <div className="flex-1 min-h-0 overflow-y-auto rounded-xl border border-stone-800/50"
          style={{ background: "var(--bg-card)" }}>
          <table className="w-full text-[11px]">
            <thead>
              <tr className="border-b border-stone-800/50">
                {["#","Channel","Customer","Items","Total","Type","Status","Time",""].map(h => (
                  <th key={h} className="text-left px-3 py-2.5 font-semibold whitespace-nowrap"
                    style={{ color: "var(--text-muted)", background: "var(--bg-card2)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map(o => {
                const meta = STATUS_META[o.status];
                return (
                  <tr key={o.id}
                    onClick={() => setSelected(o)}
                    className="border-b border-stone-800/30 hover:bg-stone-800/20 cursor-pointer transition-colors">
                    <td className="px-3 py-2.5 font-bold" style={{ color: "var(--accent)" }}>#{o.id}</td>
                    <td className="px-3 py-2.5">{o.channel === "phone" ? "📞" : "🌐"}</td>
                    <td className="px-3 py-2.5 font-medium" style={{ color: "var(--text-main)" }}>{o.name}</td>
                    <td className="px-3 py-2.5" style={{ color: "var(--text-muted)" }}>{o.items.length} item{o.items.length !== 1 ? "s" : ""}</td>
                    <td className="px-3 py-2.5 font-semibold" style={{ color: "var(--accent)" }}>${o.total.toFixed(2)}</td>
                    <td className="px-3 py-2.5 capitalize" style={{ color: "var(--text-muted)" }}>{o.type}</td>
                    <td className="px-3 py-2.5">
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold"
                        style={{ background: meta.bg, color: meta.color }}>{meta.label}</span>
                    </td>
                    <td className="px-3 py-2.5" style={{ color: "var(--text-muted)" }}>{timeSince(o.placedAt)}</td>
                    <td className="px-3 py-2.5">
                      {o.status !== "delivered" && o.status !== "cancelled" && (
                        <button onClick={e => { e.stopPropagation(); moveOrder(o.id, "next"); }}
                          className="px-2 py-0.5 rounded text-[9px] font-semibold hover:opacity-80 transition-opacity"
                          style={{ background: meta.bg, color: meta.color }}>Next →</button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {selected && <OrderDetail order={selected} onClose={() => setSelected(null)} onMove={moveOrder} />}
      </>)} {/* end tab === "orders" */}
    </main>
  );
}
