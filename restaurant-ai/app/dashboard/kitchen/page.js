/**
 * app/dashboard/kitchen/page.js
 *
 * Kitchen Ticket Display — real-time view of confirmed orders for kitchen staff.
 *
 * Wiring:
 *   - Polls /api/sessions/active every 4 seconds for completed sessions
 *   - Shows each confirmed cart as a kitchen ticket card
 *   - Staff can mark tickets as prepared (local state toggle)
 *
 * This is a "bump screen" style view — large, high-contrast, readable from a
 * kitchen pass. No sensitive caller data shown.
 */

"use client";

import { useState, useMemo } from "react";
import { ChefHat, Clock, CheckCircle, Flame, RefreshCw, Wifi, WifiOff } from "lucide-react";
import { useLiveSessions } from "../../../lib/hooks/useLiveSessions.js";

// ── Status helpers ────────────────────────────────────────────────────────────

const TICKET_COLS = [
  { id: "new",      label: "New",       color: "#f59e0b", bg: "rgba(245,158,11,0.12)"  },
  { id: "cooking",  label: "Cooking",   color: "#3b82f6", bg: "rgba(59,130,246,0.12)"  },
  { id: "ready",    label: "Ready",     color: "#22c55e", bg: "rgba(34,197,94,0.12)"   },
];

function elapsedMin(isoStr) {
  return Math.floor((Date.now() - new Date(isoStr).getTime()) / 60000);
}

function fmt(isoStr) {
  return new Date(isoStr).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

// ── Ticket card ───────────────────────────────────────────────────────────────

function TicketCard({ session, ticketStatus, onAdvance }) {
  const cart     = session.cart;
  const elapsed  = elapsedMin(session.startedAt);
  const isUrgent = elapsed > 20 && ticketStatus !== "ready";

  const colMeta = TICKET_COLS.find(c => c.id === ticketStatus) || TICKET_COLS[0];

  return (
    <div
      className="rounded-xl border overflow-hidden flex flex-col"
      style={{
        background:  "var(--bg-card)",
        borderColor: isUrgent ? "rgba(239,68,68,0.5)" : colMeta.bg,
        boxShadow:   isUrgent ? "0 0 0 1px rgba(239,68,68,0.2)" : "none",
      }}>
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b border-stone-800/50"
        style={{ background: isUrgent ? "rgba(239,68,68,0.06)" : "rgba(255,255,255,0.01)" }}>
        <div className="flex items-center gap-2">
          <span className="text-base font-black" style={{ color: colMeta.color }}>
            {session.callSid.slice(-6).toUpperCase()}
          </span>
          <span
            className="text-[9px] font-bold px-1.5 py-0.5 rounded uppercase"
            style={{ background: colMeta.bg, color: colMeta.color }}>
            {cart.fulfillment ?? "pickup"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="flex items-center gap-1 text-[10px] font-mono"
            style={{ color: isUrgent ? "#f87171" : "var(--text-muted)" }}>
            <Clock size={9} />
            {elapsed}m ago
          </span>
          {session.cart.total > 0 && (
            <span className="text-[10px] font-bold" style={{ color: "var(--accent)" }}>
              ${session.cart.total.toFixed(2)}
            </span>
          )}
        </div>
      </div>

      {/* Items */}
      <div className="flex-1 p-4 space-y-3">
        {cart.items.length === 0 ? (
          <p className="text-[11px] text-center py-4" style={{ color: "var(--text-dim)" }}>
            No items captured
          </p>
        ) : (
          cart.items.map((item, i) => (
            <div key={i} className="flex items-start gap-2">
              <span
                className="text-lg font-black leading-none w-6 shrink-0"
                style={{ color: "var(--accent)" }}>
                {item.qty}×
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold" style={{ color: "var(--text-main)" }}>
                  {item.name}
                </div>
                {item.modifiers?.length > 0 && (
                  <div className="text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>
                    {item.modifiers.map(m => m.label).join(" · ")}
                  </div>
                )}
                {item.notes && (
                  <div className="text-[10px] mt-0.5 italic" style={{ color: "#d97706" }}>
                    ⚑ {item.notes}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Action footer */}
      <div className="px-4 py-3 border-t border-stone-800/50 flex items-center gap-2">
        <span className="text-[9px] uppercase tracking-widest" style={{ color: "var(--text-dim)" }}>
          {fmt(session.startedAt)}
        </span>
        <div className="flex-1" />
        {ticketStatus !== "ready" ? (
          <button
            onClick={() => onAdvance(session.callSid)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-opacity hover:opacity-80"
            style={{ background: colMeta.bg, color: colMeta.color, border: `1px solid ${colMeta.color}40` }}>
            {ticketStatus === "new" ? "→ Start Cooking" : "→ Mark Ready"}
          </button>
        ) : (
          <span className="flex items-center gap-1 text-[11px] font-bold" style={{ color: "#4ade80" }}>
            <CheckCircle size={13} /> Ready
          </span>
        )}
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function KitchenPage() {
  const { sessions, active, completed, status, lastUpdate, refresh } = useLiveSessions({ intervalMs: 4000 });

  // Local mutations map: callSid -> "cooking"|"ready"
  const [mutations, setMutations] = useState({});

  // All sessions with at least 1 cart item — these become tickets
  const ticketSessions = useMemo(() => (
    [...active, ...completed].filter(s => s.cart.itemCount > 0)
  ), [active, completed]);

  // Derive ticket state: default "new", overridden by local mutations
  const ticketStates = useMemo(() => {
    const map = {};
    for (const s of ticketSessions) {
      map[s.callSid] = mutations[s.callSid] || "new";
    }
    return map;
  }, [ticketSessions, mutations]);

  function advanceTicket(callSid) {
    setMutations(prev => {
      const cur = ticketStates[callSid] ?? "new";
      return { ...prev, [callSid]: cur === "new" ? "cooking" : "ready" };
    });
  }

  const byCol = {
    new:     ticketSessions.filter(s => (ticketStates[s.callSid] ?? "new") === "new"),
    cooking: ticketSessions.filter(s => ticketStates[s.callSid] === "cooking"),
    ready:   ticketSessions.filter(s => ticketStates[s.callSid] === "ready"),
  };

  return (
    <main className="p-5 space-y-4 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(245,158,11,0.1)" }}>
            <ChefHat size={17} style={{ color: "var(--accent)" }} />
          </div>
          <div>
            <h1 className="text-lg font-bold" style={{ color: "var(--text-main)" }}>Kitchen Display</h1>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              AI phone orders · live bump screen
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 text-[10px]"
            style={{ color: status === "live" ? "#4ade80" : "#f87171" }}>
            {status === "live" ? <Wifi size={10} /> : <WifiOff size={10} />}
            {status === "live" && lastUpdate
              ? `synced ${new Date(lastUpdate).toLocaleTimeString()}`
              : status}
          </span>
          <button onClick={refresh} className="p-1.5 rounded hover:bg-stone-800/60"
            style={{ color: "var(--text-muted)" }}>
            <RefreshCw size={12} />
          </button>
          {/* Flame badge for active count */}
          {byCol.new.length > 0 && (
            <span className="flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full font-semibold"
              style={{ background: "rgba(245,158,11,0.1)", color: "var(--accent)", border: "1px solid rgba(245,158,11,0.2)" }}>
              <Flame size={11} /> {byCol.new.length} new
            </span>
          )}
        </div>
      </div>

      {ticketSessions.length === 0 ? (
        /* Empty state */
        <div className="flex-1 flex flex-col items-center justify-center gap-4 rounded-xl border border-stone-800/40"
          style={{ background: "var(--bg-card)" }}>
          <ChefHat size={40} style={{ color: "var(--text-dim)" }} />
          <div className="text-center">
            <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>No tickets yet</p>
            <p className="text-xs mt-1" style={{ color: "var(--text-dim)" }}>
              Kitchen tickets appear here as AI phone orders come in and are confirmed.
            </p>
          </div>
        </div>
      ) : (
        /* Kanban board */
        <div className="flex gap-3 flex-1 min-h-0 overflow-x-auto pb-2">
          {TICKET_COLS.map(col => (
            <div key={col.id}
              className="flex flex-col rounded-xl border border-stone-800/50 overflow-hidden min-w-[260px] flex-1"
              style={{ background: "rgba(255,255,255,0.01)" }}>
              {/* Column header */}
              <div className="flex items-center justify-between px-3 py-2.5 border-b border-stone-800/50"
                style={{ background: "var(--bg-card)" }}>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: col.color }} />
                  <span className="text-[12px] font-bold" style={{ color: "var(--text-main)" }}>{col.label}</span>
                </div>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                  style={{ background: col.bg, color: col.color }}>
                  {byCol[col.id].length}
                </span>
              </div>

              {/* Tickets */}
              <div className="flex-1 overflow-y-auto p-2 space-y-2">
                {byCol[col.id].length === 0 && (
                  <div className="text-center py-8 text-[10px]" style={{ color: "var(--text-dim)" }}>
                    No {col.label.toLowerCase()} tickets
                  </div>
                )}
                {byCol[col.id].map(sess => (
                  <TicketCard
                    key={sess.callSid}
                    session={sess}
                    ticketStatus={ticketStates[sess.callSid] ?? "new"}
                    onAdvance={advanceTicket}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
