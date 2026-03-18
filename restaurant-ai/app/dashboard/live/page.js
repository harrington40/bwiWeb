"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  Phone, PhoneOff, PhoneIncoming, PhoneMissed, PhoneForwarded,
  Mic, MicOff, Volume2, VolumeX, Pause, Play, Clock,
  ShoppingBag, Plus, Minus, Trash2, CheckCircle, Zap,
  AlertTriangle, ChefHat, User, DollarSign, Send,
  Music, Megaphone, RefreshCw, Wifi, WifiOff,
} from "lucide-react";
import { useLiveSessions } from "../../../lib/hooks/useLiveSessions.js";

// ── Menu quick-select data ────────────────────────────────────────────────────

const MENU_QUICK = [
  { id: 1,  name: "Margherita Pizza",   price: 14.99, cat: "Mains"     },
  { id: 2,  name: "Ribeye Steak",       price: 32.99, cat: "Mains"     },
  { id: 3,  name: "Pasta Carbonara",    price: 17.99, cat: "Mains"     },
  { id: 4,  name: "Burger & Fries",     price: 13.99, cat: "Mains"     },
  { id: 5,  name: "Caesar Salad",       price: 10.99, cat: "Starters"  },
  { id: 6,  name: "Garlic Bread",       price: 5.99,  cat: "Starters"  },
  { id: 7,  name: "Soup of the Day",    price: 7.99,  cat: "Starters"  },
  { id: 8,  name: "Tiramisu",           price: 8.99,  cat: "Desserts"  },
  { id: 9,  name: "Chocolate Lava Cake",price: 9.99,  cat: "Desserts"  },
  { id: 10, name: "Coke / Diet Coke",   price: 3.49,  cat: "Drinks"    },
  { id: 11, name: "Fresh Lemonade",     price: 4.49,  cat: "Drinks"    },
  { id: 12, name: "House Red Wine",     price: 8.99,  cat: "Drinks"    },
  { id: 13, name: "Milkshake",          price: 5.99,  cat: "Drinks"    },
];

const CATS = ["All", "Starters", "Mains", "Desserts", "Drinks"];

const MUSIC_TRACKS = [
  { id: "jazz",      label: "Smooth Jazz",       emoji: "🎷" },
  { id: "classical", label: "Classical Piano",   emoji: "🎹" },
  { id: "corporate", label: "Corporate Ambient", emoji: "🎸" },
  { id: "lofi",      label: "Lo-Fi Chill",       emoji: "🎵" },
  { id: "nature",    label: "Nature Sounds",     emoji: "🌿" },
];

const CALLERS = [
  { name: "James Harrington",  phone: "+1 (212) 555-0182", intent: "Takeout order",       ai: true  },
  { name: "Unknown Caller",    phone: "+1 (646) 555-0277", intent: "Reservation request", ai: true  },
  { name: "Sofia Patel",       phone: "+1 (917) 555-0341", intent: "Menu enquiry",        ai: false },
  { name: "Marcus Webb",       phone: "+1 (312) 555-0391", intent: "Takeout order",       ai: true  },
  { name: "Elena Kowalski",    phone: "+1 (713) 555-0567", intent: "Modify order",        ai: true  },
];

// Simulated AI transcript lines per call
const TRANSCRIPT_LINES = [
  { who: "ai",     text: "Thank you for calling The Rustic Fork, how can I help you today?" },
  { who: "caller", text: "Hi, I'd like to place a takeout order please."                    },
  { who: "ai",     text: "Of course! What would you like to order?"                         },
  { who: "caller", text: "Can I get a Margherita Pizza and a Coke? Oh, and some garlic bread too." },
  { who: "ai",     text: "Got it — one Margherita Pizza, one Coke, and one Garlic Bread. Is there anything else?" },
  { who: "caller", text: "That's everything. How long will it be?"                          },
  { who: "ai",     text: "Your order will be ready in approximately 20–25 minutes. Can I take your name?" },
];

let uid = 100;
function makeQueueCall() {
  const c = CALLERS[Math.floor(Math.random() * CALLERS.length)];
  return { ...c, id: uid++, wait: 0 };
}

function fmt(s) {
  return `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;
}

// ── Hold music bars ──────────────────────────────────────────────────────────

function MusicBars({ color = "#818cf8" }) {
  return (
    <span className="inline-flex items-end gap-px" style={{ height: 14, color }}>
      {[6, 11, 8, 13, 9, 11, 7].map((h, i) => (
        <span key={i}
          className="inline-block w-0.5 rounded-sm animate-bounce"
          style={{
            height: h,
            background: "currentColor",
            animationDelay: `${i * 0.1}s`,
            animationDuration: `${0.45 + (i % 3) * 0.15}s`,
          }}
        />
      ))}
    </span>
  );
}

// ── Queue settings panel ──────────────────────────────────────────────────────

function QueueSettingsPanel({
  musicEnabled, musicTrack, onMusicToggle, onMusicTrack,
  announceEnabled, announceInterval, announceCountdown, lastAnnouncedAgo,
  onAnnounceToggle, onAnnounceInterval, onAnnounceNow, queueLength,
}) {
  const track = MUSIC_TRACKS.find(t => t.id === musicTrack) || MUSIC_TRACKS[0];
  return (
    <div className="rounded-xl border border-stone-800/50 mb-3 overflow-hidden grid grid-cols-1 sm:grid-cols-2"
      style={{ background: "var(--bg-card)", borderColor: "rgba(245,158,11,0.12)" }}>

      {/* Hold Music */}
      <div className="px-4 py-3 sm:border-r border-stone-800/40">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <Music size={12} style={{ color: musicEnabled ? "#818cf8" : "#4b5563" }} />
            <span className="text-[11px] font-semibold" style={{ color: musicEnabled ? "var(--text-main)" : "var(--text-muted)" }}>
              Hold Music
            </span>
          </div>
          <button onClick={onMusicToggle}
            className="relative w-8 h-4 rounded-full transition-colors cursor-pointer shrink-0"
            style={{ background: musicEnabled ? "#7c3aed" : "#3d3530" }}>
            <span className="absolute top-0.5 w-3 h-3 rounded-full bg-white shadow transition-all"
              style={{ left: musicEnabled ? "calc(100% - 14px)" : "2px" }} />
          </button>
        </div>
        {musicEnabled ? (
          <div className="flex items-center gap-2">
            <MusicBars color="#818cf8" />
            <select value={musicTrack} onChange={e => onMusicTrack(e.target.value)}
              className="flex-1 text-[10px] px-2 py-1 rounded-lg border outline-none min-w-0"
              style={{ background: "#0c0a08", borderColor: "#3d3530", color: "var(--text-main)" }}>
              {MUSIC_TRACKS.map(t => <option key={t.id} value={t.id}>{t.emoji} {t.label}</option>)}
            </select>
          </div>
        ) : (
          <p className="text-[10px]" style={{ color: "#57534e" }}>Callers hear silence while waiting</p>
        )}
      </div>

      {/* Wait Announcement */}
      <div className="px-4 py-3 border-t sm:border-t-0 border-stone-800/40">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <Megaphone size={12} style={{ color: announceEnabled ? "#4ade80" : "#4b5563" }} />
            <span className="text-[11px] font-semibold" style={{ color: announceEnabled ? "var(--text-main)" : "var(--text-muted)" }}>
              Wait Announcement
            </span>
          </div>
          <button onClick={onAnnounceToggle}
            className="relative w-8 h-4 rounded-full transition-colors cursor-pointer shrink-0"
            style={{ background: announceEnabled ? "#22c55e" : "#3d3530" }}>
            <span className="absolute top-0.5 w-3 h-3 rounded-full bg-white shadow transition-all"
              style={{ left: announceEnabled ? "calc(100% - 14px)" : "2px" }} />
          </button>
        </div>
        {announceEnabled ? (
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>Every</span>
            <select value={announceInterval} onChange={e => onAnnounceInterval(Number(e.target.value))}
              className="text-[10px] px-1.5 py-0.5 rounded-lg border outline-none"
              style={{ background: "#0c0a08", borderColor: "#3d3530", color: "var(--text-main)" }}>
              {[15, 30, 45, 60, 90, 120].map(v => <option key={v} value={v}>{v}s</option>)}
            </select>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded"
              style={{ background: "rgba(34,197,94,0.1)", color: "#4ade80" }}>
              next {announceCountdown}s
            </span>
            <button onClick={onAnnounceNow} disabled={queueLength === 0}
              className="text-[9px] font-semibold px-2 py-0.5 rounded-lg transition-colors hover:opacity-80 disabled:opacity-40"
              style={{ background: "rgba(34,197,94,0.1)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.2)" }}>
              Announce Now
            </button>
            {lastAnnouncedAgo !== null && (
              <span className="text-[9px]" style={{ color: "#57534e" }}>
                · last {lastAnnouncedAgo < 3 ? "just now" : `${lastAnnouncedAgo}s ago`}
              </span>
            )}
          </div>
        ) : (
          <p className="text-[10px]" style={{ color: "#57534e" }}>Callers not told their estimated wait time</p>
        )}
      </div>
    </div>
  );
}

// ── Order builder ─────────────────────────────────────────────────────────────

function OrderBuilder({ items, onAdd, onRemove, onClear, onSubmit }) {
  const [cat, setCat] = useState("All");
  const filtered = MENU_QUICK.filter(m => cat === "All" || m.cat === cat);
  const total = items.reduce((a, i) => a + i.price * i.qty, 0);
  const [notes, setNotes] = useState("");

  return (
    <div className="flex flex-col h-full">
      {/* Menu picker */}
      <div className="border-b border-stone-800/50 p-3">
        <div className="text-[10px] font-semibold mb-2 uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
          Quick Add Items
        </div>
        <div className="flex gap-1 flex-wrap mb-2">
          {CATS.map(c => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className="px-2 py-0.5 rounded text-[9px] font-semibold transition-colors"
              style={{
                background: cat === c ? "var(--accent)" : "rgba(255,255,255,0.04)",
                color:      cat === c ? "#0c0a08"        : "var(--text-muted)",
              }}
            >{c}</button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-1 max-h-40 overflow-y-auto">
          {filtered.map(m => (
            <button
              key={m.id}
              onClick={() => onAdd(m)}
              className="text-left px-2.5 py-1.5 rounded-lg border border-stone-800/40 text-[10px] transition-colors hover:border-amber-500/30 hover:bg-amber-500/5"
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              <div className="font-medium truncate" style={{ color: "var(--text-main)" }}>{m.name}</div>
              <div style={{ color: "var(--accent)" }}>${m.price.toFixed(2)}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Cart */}
      <div className="flex-1 overflow-y-auto p-3">
        <div className="text-[10px] font-semibold mb-2 uppercase tracking-wide flex items-center justify-between" style={{ color: "var(--text-muted)" }}>
          <span>Order Summary</span>
          {items.length > 0 && (
            <button onClick={onClear} className="text-[9px]" style={{ color: "#f87171" }}>Clear</button>
          )}
        </div>
        {items.length === 0 ? (
          <div className="text-center py-6 text-[11px]" style={{ color: "var(--text-dim)" }}>
            No items yet — add from menu above
          </div>
        ) : (
          <div className="space-y-1.5">
            {items.map(item => (
              <div key={item.id} className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-stone-800/40"
                style={{ background: "rgba(255,255,255,0.02)" }}>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-medium truncate" style={{ color: "var(--text-main)" }}>{item.name}</div>
                  <div className="text-[9px]" style={{ color: "var(--accent)" }}>${(item.price * item.qty).toFixed(2)}</div>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => onRemove(item.id, -1)} className="w-5 h-5 rounded flex items-center justify-center hover:bg-stone-700/60" style={{ color: "var(--text-muted)" }}><Minus size={9} /></button>
                  <span className="text-[10px] w-5 text-center font-semibold" style={{ color: "var(--text-main)" }}>{item.qty}</span>
                  <button onClick={() => onRemove(item.id, 1)}  className="w-5 h-5 rounded flex items-center justify-center hover:bg-stone-700/60" style={{ color: "var(--text-muted)" }}><Plus  size={9} /></button>
                  <button onClick={() => onRemove(item.id, 0)}  className="w-5 h-5 rounded flex items-center justify-center hover:bg-red-900/40" style={{ color: "#f87171" }}><Trash2 size={9} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {items.length > 0 && (
          <div className="mt-3 space-y-2">
            <input
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Special instructions / allergies…"
              className="w-full px-2.5 py-1.5 rounded-lg text-[10px] border outline-none"
              style={{ background: "rgba(255,255,255,0.03)", borderColor: "#3d3530", color: "var(--text-main)" }}
            />
            <div className="flex items-center justify-between pt-1 border-t border-stone-800/40">
              <span className="text-[11px] font-bold" style={{ color: "var(--text-main)" }}>Total</span>
              <span className="text-sm font-bold" style={{ color: "var(--accent)" }}>${total.toFixed(2)}</span>
            </div>
            <button
              onClick={() => onSubmit(items, notes, total)}
              className="w-full py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)", color: "#0c0a08" }}
            >
              <Send size={11} /> Place Order  ·  ${total.toFixed(2)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Active call panel ─────────────────────────────────────────────────────────

function ActiveCallPanel({ call, onEnd, onHold, onTransfer }) {
  const [elapsed,  setElapsed]  = useState(0);
  const [muted,    setMuted]    = useState(false);
  const [vol,      setVol]      = useState(true);
  const [isOnHold, setIsOnHold] = useState(false);
  const [transcriptIdx, setTIdx] = useState(0);
  const [orderItems, setOrderItems] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, []);

  // Drip transcript lines
  useEffect(() => {
    if (transcriptIdx >= TRANSCRIPT_LINES.length) return;
    const t = setTimeout(() => setTIdx(i => i + 1), 2200 + Math.random() * 1200);
    return () => clearTimeout(t);
  }, [transcriptIdx]);

  function addItem(m) {
    setOrderItems(prev => {
      const ex = prev.find(i => i.id === m.id);
      if (ex) return prev.map(i => i.id === m.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...m, qty: 1 }];
    });
  }
  function changeItem(id, delta) {
    if (delta === 0) return setOrderItems(p => p.filter(i => i.id !== id));
    setOrderItems(p => p.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  }

  function handleSubmitOrder(items, notes, total) {
    setSubmitted(true);
  }
  function handleHold() { setIsOnHold(h => !h); onHold(call.id); }

  return (
    <div className="flex gap-3 h-full" style={{ minHeight: 480 }}>
      {/* Left: call info + transcript */}
      <div className="flex flex-col flex-1 min-w-0 rounded-xl border border-amber-500/20 overflow-hidden"
        style={{ background: "var(--bg-card)", boxShadow: "0 0 0 1px rgba(245,158,11,0.06)" }}>
        {/* Call header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-stone-800/50"
          style={{ background: "rgba(245,158,11,0.03)" }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
              style={{ background: "rgba(245,158,11,0.15)", color: "var(--accent)" }}>
              {call.name[0]}
            </div>
            <div>
              <div className="text-sm font-semibold" style={{ color: "var(--text-main)" }}>{call.name}</div>
              <div className="text-[10px]" style={{ color: "var(--text-muted)" }}>{call.phone}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full"
              style={{ background: isOnHold ? "rgba(99,102,241,0.12)" : "rgba(34,197,94,0.12)",
                       color: isOnHold ? "#818cf8" : "#4ade80" }}>
              {isOnHold ? "⏸ " : "● "}{fmt(elapsed)}
            </span>
            {call.ai && (
              <span className="flex items-center gap-1 text-[9px] font-semibold"
                style={{ color: "#4ade80" }}><Zap size={8} /> AI Handling</span>
            )}
          </div>
        </div>

        {/* Intent */}
        <div className="flex items-center gap-2 px-4 py-2 border-b border-stone-800/40"
          style={{ background: "rgba(255,255,255,0.01)" }}>
          <span className="text-[10px] px-2 py-0.5 rounded font-semibold"
            style={{ background: "rgba(245,158,11,0.1)", color: "var(--accent)" }}>
            {call.intent}
          </span>
          <span className="text-[10px]" style={{ color: "var(--text-dim)" }}>· AI detected intent</span>
        </div>

        {/* Transcript */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
          <div className="text-[9px] uppercase tracking-widest mb-2" style={{ color: "var(--text-dim)" }}>
            Live Transcript
          </div>
          {TRANSCRIPT_LINES.slice(0, transcriptIdx).map((line, i) => (
            <div key={i} className={`flex ${line.who === "ai" ? "justify-start" : "justify-end"}`}>
              <div className="max-w-[80%] px-3 py-2 rounded-xl text-[11px]"
                style={{
                  background: line.who === "ai" ? "rgba(245,158,11,0.08)" : "rgba(96,165,250,0.1)",
                  color:      line.who === "ai" ? "var(--text-main)"       : "#93c5fd",
                  borderBottomLeftRadius:  line.who === "ai" ? 4 : undefined,
                  borderBottomRightRadius: line.who !== "ai" ? 4 : undefined,
                }}>
                <div className="text-[8px] font-semibold mb-1 opacity-60 uppercase tracking-wide">
                  {line.who === "ai" ? "🤖 Bistro AI" : "📞 Caller"}
                </div>
                {line.text}
              </div>
            </div>
          ))}
          {transcriptIdx < TRANSCRIPT_LINES.length && (
            <div className="flex justify-start">
              <div className="px-3 py-2 rounded-xl text-[11px] flex items-center gap-1"
                style={{ background: "rgba(245,158,11,0.06)", color: "var(--text-dim)" }}>
                <span className="animate-pulse">●</span> <span className="animate-pulse" style={{ animationDelay: "0.2s" }}>●</span> <span className="animate-pulse" style={{ animationDelay: "0.4s" }}>●</span>
              </div>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1.5 px-4 py-3 border-t border-stone-800/50">
          <button onClick={() => setMuted(m => !m)} className="p-2 rounded-lg transition-colors hover:bg-stone-800/60"
            style={{ color: muted ? "#f87171" : "var(--text-muted)" }}>
            {muted ? <MicOff size={14} /> : <Mic size={14} />}
          </button>
          <button onClick={() => setVol(v => !v)} className="p-2 rounded-lg transition-colors hover:bg-stone-800/60"
            style={{ color: vol ? "var(--text-muted)" : "#f87171" }}>
            {vol ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>
          <button onClick={handleHold} className="p-2 rounded-lg transition-colors hover:bg-stone-800/60"
            style={{ color: isOnHold ? "#818cf8" : "var(--text-muted)" }}>
            {isOnHold ? <Play size={14} /> : <Pause size={14} />}
          </button>
          <button onClick={() => onTransfer(call.id)} className="p-2 rounded-lg transition-colors hover:bg-stone-800/60"
            style={{ color: "var(--text-muted)" }}>
            <PhoneForwarded size={14} />
          </button>
          <button onClick={() => onEnd(call.id)}
            className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
            style={{ background: "rgba(239,68,68,0.1)", color: "#f87171", border: "1px solid rgba(239,68,68,0.2)" }}>
            <PhoneOff size={12} /> End Call
          </button>
        </div>
      </div>

      {/* Right: order builder */}
      <div className="w-72 shrink-0 rounded-xl border border-stone-800/50 overflow-hidden" style={{ background: "var(--bg-card)" }}>
        <div className="px-3 py-2.5 border-b border-stone-800/50 flex items-center gap-2"
          style={{ background: "rgba(255,255,255,0.01)" }}>
          <ShoppingBag size={13} style={{ color: "var(--accent)" }} />
          <span className="text-xs font-semibold" style={{ color: "var(--text-main)" }}>Build Phone Order</span>
        </div>
        {submitted ? (
          <div className="flex flex-col items-center justify-center h-64 gap-3">
            <CheckCircle size={32} style={{ color: "#4ade80" }} />
            <div className="text-sm font-semibold" style={{ color: "var(--text-main)" }}>Order Placed!</div>
            <div className="text-[11px]" style={{ color: "var(--text-muted)" }}>Sent to kitchen</div>
            <button onClick={() => setSubmitted(false)}
              className="px-4 py-1.5 rounded-lg text-xs font-semibold"
              style={{ background: "rgba(245,158,11,0.1)", color: "var(--accent)", border: "1px solid rgba(245,158,11,0.2)" }}>
              New Order
            </button>
          </div>
        ) : (
          <OrderBuilder
            items={orderItems}
            onAdd={addItem}
            onRemove={changeItem}
            onClear={() => setOrderItems([])}
            onSubmit={handleSubmitOrder}
          />
        )}
      </div>
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function LiveCallsPage() {
  const [queue,   setQueue]   = useState(CALLERS.map((c, i) => ({ ...c, id: i, wait: i * 18 })));
  const [active,  setActive]  = useState(null);
  const [ended,   setEnded]   = useState(0);

  // Real AI sessions from API
  const { active: aiActive, handoffs, status: sessStatus, lastUpdate, forceClose, refresh } = useLiveSessions({ intervalMs: 3000 });

  // Queue experience
  const [holdMusicEnabled,  setHoldMusicEnabled]  = useState(true);
  const [holdMusicTrack,    setHoldMusicTrack]    = useState("jazz");
  const [announceEnabled,   setAnnounceEnabled]   = useState(true);
  const [announceInterval,  setAnnounceInterval]  = useState(30);
  const [announceCountdown, setAnnounceCountdown] = useState(30);
  const [lastAnnouncedAgo,  setLastAnnouncedAgo]  = useState(null);

  // Tick wait times
  useEffect(() => {
    const t = setInterval(() => setQueue(q => q.map(c => ({ ...c, wait: c.wait + 1 }))), 1000);
    return () => clearInterval(t);
  }, []);

  // Occasionally add a new call
  useEffect(() => {
    const t = setTimeout(() => {
      if (queue.length < 8) setQueue(q => [...q, makeQueueCall()]);
    }, 20000 + Math.random() * 15000);
    return () => clearTimeout(t);
  }, [queue.length]);

  // Announcement countdown
  useEffect(() => {
    if (!announceEnabled) { setAnnounceCountdown(announceInterval); return; }
    let cd = announceInterval;
    let ago = null;
    const t = setInterval(() => {
      cd  -= 1;
      if (ago !== null) ago += 1;
      if (cd <= 0) {
        ago = 0;
        cd  = announceInterval;
      }
      setAnnounceCountdown(cd);
      setLastAnnouncedAgo(ago);
    }, 1000);
    return () => clearInterval(t);
  }, [announceEnabled, announceInterval]);

  function handleAnnounceNow() {
    setLastAnnouncedAgo(0);
    setAnnounceCountdown(announceInterval);
  }
  function handleAnnounceInterval(val) {
    setAnnounceInterval(val);
    setAnnounceCountdown(val);
  }

  function answer(id) {
    const call = queue.find(c => c.id === id);
    if (!call || active) return;
    setQueue(q => q.filter(c => c.id !== id));
    setActive(call);
  }
  function decline(id) {
    setQueue(q => q.filter(c => c.id !== id));
    setEnded(e => e + 1);
  }
  function endCall()      { setActive(null); setEnded(e => e + 1); }
  function holdCall()     { /* toggle handled inside panel */ }
  function transferCall() { setActive(null); setEnded(e => e + 1); }

  const urgent = queue.filter(c => c.wait > 90).length;

  return (
    <main className="p-5 space-y-4 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center relative"
            style={{ background: "rgba(245,158,11,0.1)" }}>
            <Phone size={17} style={{ color: "var(--accent)" }} />
            {(active || queue.length > 0) && (
              <span className="absolute top-0 right-0 w-2.5 h-2.5 rounded-full bg-amber-500 border-2 border-stone-900 animate-pulse" />
            )}
          </div>
          <div>
            <h1 className="text-lg font-bold" style={{ color: "var(--text-main)" }}>Live Calls</h1>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>AI-assisted phone ordering & customer service</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {urgent > 0 && (
            <span className="flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full animate-pulse"
              style={{ background: "rgba(239,68,68,0.1)", color: "#f87171", border: "1px solid rgba(239,68,68,0.2)" }}>
              <AlertTriangle size={10} /> {urgent} caller{urgent > 1 ? "s" : ""} waiting &gt;90s
            </span>
          )}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "In Queue",     val: queue.length,  color: "#f59e0b" },
              { label: "Active",       val: active ? 1 : 0, color: "#4ade80" },
              { label: "Handled Today",val: 84 + ended,    color: "#60a5fa" },
            ].map(s => (
              <div key={s.label} className="text-center px-3 py-1.5 rounded-lg border border-stone-800/40"
                style={{ background: "var(--bg-card)" }}>
                <div className="text-base font-bold leading-none" style={{ color: s.color }}>{s.val}</div>
                <div className="text-[9px] mt-0.5" style={{ color: "var(--text-muted)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active call */}
      {active ? (
        <div className="flex-1 min-h-0">
          <ActiveCallPanel
            call={active}
            onEnd={endCall}
            onHold={holdCall}
            onTransfer={transferCall}
          />
        </div>
      ) : (
        <div className="flex-1 min-h-0 rounded-xl border border-stone-800/40 flex flex-col items-center justify-center gap-3"
          style={{ background: "var(--bg-card)" }}>
          <Phone size={32} style={{ color: "var(--text-dim)" }} />
          <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>No active call</p>
          <p className="text-xs" style={{ color: "var(--text-dim)" }}>Answer a queued call below to begin</p>
        </div>
      )}

      {/* AI Sessions (live from API) */}
      <div className="shrink-0">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-semibold flex items-center gap-2" style={{ color: "var(--text-main)" }}>
            <Zap size={13} style={{ color: "#4ade80" }} />
            AI Active Sessions
            <span className="text-xs px-1.5 py-0.5 rounded-md font-normal"
              style={{ background: "rgba(34,197,94,0.1)", color: "#4ade80" }}>
              {aiActive.length + handoffs.length}
            </span>
          </h2>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-[10px]"
              style={{ color: sessStatus === "live" ? "#4ade80" : sessStatus === "error" ? "#f87171" : "#f59e0b" }}>
              {sessStatus === "live" ? <Wifi size={10} /> : <WifiOff size={10} />}
              {sessStatus === "live" ? `updated ${lastUpdate ? new Date(lastUpdate).toLocaleTimeString() : "–"}` : sessStatus}
            </span>
            <button onClick={refresh} className="p-1 rounded hover:bg-stone-800/60" style={{ color: "var(--text-muted)" }}>
              <RefreshCw size={11} />
            </button>
          </div>
        </div>
        {(aiActive.length + handoffs.length) === 0 ? (
          <div className="rounded-xl border border-stone-800/40 px-4 py-3 text-[11px] text-center"
            style={{ background: "var(--bg-card)", color: "var(--text-dim)" }}>
            No active AI calls right now — sessions appear here when Twilio calls come in.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
            {[...aiActive, ...handoffs].map(sess => (
              <div key={sess.callSid}
                className="rounded-xl border overflow-hidden"
                style={{
                  background: "var(--bg-card)",
                  borderColor: sess.status === "handoff" ? "rgba(239,68,68,0.3)" : "rgba(34,197,94,0.2)",
                }}>
                <div className="flex items-center justify-between px-3 py-2.5 border-b border-stone-800/40">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold"
                      style={{ background: "rgba(245,158,11,0.12)", color: "var(--accent)" }}>
                      {sess.callerMask?.slice(-4) ?? "??"}
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold" style={{ color: "var(--text-main)" }}>{sess.callerMask}</div>
                      <div className="text-[9px]" style={{ color: "var(--text-muted)" }}>Turn {sess.turnCount}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] px-1.5 py-0.5 rounded font-semibold"
                      style={{ background: sess.status === "handoff" ? "rgba(239,68,68,0.1)" : "rgba(34,197,94,0.1)",
                               color: sess.status === "handoff" ? "#f87171" : "#4ade80" }}>
                      {sess.status === "handoff" ? "⚡ Escalated" : `● ${sess.state}`}
                    </span>
                  </div>
                </div>
                <div className="px-3 py-2 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                      {sess.cart.itemCount} item{sess.cart.itemCount !== 1 ? "s" : ""}
                      {sess.cart.fulfillment ? ` · ${sess.cart.fulfillment}` : ""}
                    </div>
                    {sess.cart.total > 0 && (
                      <div className="text-[11px] font-bold" style={{ color: "var(--accent)" }}>
                        ${sess.cart.total.toFixed(2)}
                      </div>
                    )}
                  </div>
                  {sess.status === "handoff" && (
                    <button
                      onClick={() => forceClose(sess.callSid)}
                      className="text-[9px] font-semibold px-2 py-1 rounded hover:opacity-80"
                      style={{ background: "rgba(239,68,68,0.1)", color: "#f87171", border: "1px solid rgba(239,68,68,0.2)" }}>
                      Dismiss
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Queue */}
      <div className="shrink-0">
        <h2 className="text-sm font-semibold mb-2 flex items-center gap-2" style={{ color: "var(--text-main)" }}>
          <PhoneIncoming size={13} style={{ color: "#facc15" }} />
          Incoming Queue
          <span className="text-xs px-1.5 py-0.5 rounded-md font-normal"
            style={{ background: "rgba(250,204,21,0.1)", color: "#facc15" }}>
            {queue.length} waiting
          </span>
        </h2>
<QueueSettingsPanel
          musicEnabled={holdMusicEnabled}
          musicTrack={holdMusicTrack}
          onMusicToggle={() => setHoldMusicEnabled(e => !e)}
          onMusicTrack={setHoldMusicTrack}
          announceEnabled={announceEnabled}
          announceInterval={announceInterval}
          announceCountdown={announceCountdown}
          lastAnnouncedAgo={lastAnnouncedAgo}
          onAnnounceToggle={() => setAnnounceEnabled(e => !e)}
          onAnnounceInterval={handleAnnounceInterval}
          onAnnounceNow={handleAnnounceNow}
          queueLength={queue.length}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
          {queue.map((call, i) => (
            <div
              key={call.id}
              className="rounded-xl border transition-colors overflow-hidden"
              style={{
                background:  "var(--bg-card)",
                borderColor: call.wait > 90 ? "rgba(239,68,68,0.3)" : call.wait > 45 ? "rgba(245,158,11,0.3)" : "rgba(255,255,255,0.06)",
              }}
            >
              {/* Main row */}
              <div className="flex items-center gap-2.5 px-3 py-2.5">
                <div className="relative shrink-0">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs"
                    style={{ background: "rgba(245,158,11,0.12)", color: "var(--accent)" }}>
                    {call.name[0]}
                  </div>
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full border-2 border-stone-900 animate-pulse"
                    style={{ background: call.wait > 90 ? "#ef4444" : "#f59e0b" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-semibold truncate" style={{ color: "var(--text-main)" }}>{call.name}</div>
                  <div className="text-[9px] flex gap-1.5 items-center flex-wrap mt-0.5">
                    <span style={{ color: "var(--text-muted)" }}>{call.intent}</span>
                    {call.ai && <span className="text-[8px]" style={{ color: "#4ade80" }}>⚡ AI ready</span>}
                  </div>
                </div>
                <span className="text-[10px] font-mono shrink-0" style={{ color: call.wait > 90 ? "#f87171" : call.wait > 45 ? "#fb923c" : "var(--text-muted)" }}>
                  {fmt(call.wait)}
                </span>
                <div className="flex gap-1 shrink-0">
                  <button onClick={() => decline(call.id)}
                    className="p-1.5 rounded-lg hover:bg-red-900/30 transition-colors" style={{ color: "#f87171" }}>
                    <PhoneMissed size={12} />
                  </button>
                  <button
                    onClick={() => answer(call.id)}
                    disabled={!!active}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold transition-colors hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed"
                    style={{ background: "#22c55e", color: "white" }}
                  >
                    <Phone size={9} /> Answer
                  </button>
                </div>
              </div>
              {/* Music + announcement strip */}
              {(holdMusicEnabled || announceEnabled) && (
                <div className="flex items-center gap-4 px-3 py-1.5 border-t border-stone-800/30 flex-wrap"
                  style={{ background: "rgba(255,255,255,0.014)" }}>
                  {holdMusicEnabled && (
                    <span className="flex items-center gap-1.5 text-[9px]" style={{ color: "#818cf8" }}>
                      <MusicBars color="#818cf8" />
                      <span>{MUSIC_TRACKS.find(t => t.id === holdMusicTrack)?.emoji} {MUSIC_TRACKS.find(t => t.id === holdMusicTrack)?.label}</span>
                    </span>
                  )}
                  {announceEnabled && (
                    <span className="flex items-center gap-1 text-[9px]"
                      style={{ color: lastAnnouncedAgo !== null ? "#4ade80" : "#57534e" }}>
                      <Megaphone size={9} />
                      {lastAnnouncedAgo !== null
                        ? <>~{Math.max(1, (i + 1) * 3)}m wait · announced {lastAnnouncedAgo < 3 ? "just now" : `${lastAnnouncedAgo}s ago`}</>
                        : <>~{Math.max(1, (i + 1) * 3)}m est. wait · pending announcement</>
                      }
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
