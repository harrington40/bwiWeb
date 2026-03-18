"use client";

import { useState } from "react";
import {
  CalendarDays, Clock, Users, Phone, Plus, Search,
  ChevronLeft, ChevronRight, Check, X, Edit2,
  AlertTriangle, CheckCircle, Utensils,
} from "lucide-react";

// ── Data ──────────────────────────────────────────────────────────────────────

const TABLES = [
  { id: "T-1",  seats: 2, zone: "Window"  },
  { id: "T-2",  seats: 2, zone: "Window"  },
  { id: "T-3",  seats: 4, zone: "Main"    },
  { id: "T-4",  seats: 4, zone: "Main"    },
  { id: "T-5",  seats: 4, zone: "Main"    },
  { id: "T-6",  seats: 6, zone: "Main"    },
  { id: "T-7",  seats: 6, zone: "Patio"   },
  { id: "T-8",  seats: 8, zone: "Private" },
  { id: "T-9",  seats: 2, zone: "Bar"     },
  { id: "T-10", seats: 2, zone: "Bar"     },
  { id: "T-11", seats: 4, zone: "Patio"   },
  { id: "T-12", seats: 10,zone: "Private" },
];

const today = new Date();
const dd = d => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

let _rid = 1;
function mkRes(h, partySize, name, phone, table, offset = 0, special = "", status = "confirmed") {
  const d = new Date(today);
  d.setDate(d.getDate() + offset);
  d.setHours(h, 0, 0, 0);
  return { id: _rid++, name, phone, partySize, table, time: d, special, status, channel: Math.random() > 0.5 ? "phone" : "online" };
}

const RESERVATIONS = [
  mkRes(12, 2, "James Harrington",  "+1 (212) 555-0182", "T-1",  0, "", "confirmed"),
  mkRes(12, 4, "Sofia Patel",       "+1 (415) 555-0247", "T-3",  0, "Vegetarian", "confirmed"),
  mkRes(13, 6, "Marcus Webb",       "+1 (312) 555-0391", "T-6",  0, "", "confirmed"),
  mkRes(14, 2, "Elena Kowalski",    "+1 (713) 555-0567", "T-2",  0, "Window seat please", "confirmed"),
  mkRes(18, 4, "Rachel Kim",        "+1 (617) 555-0299", "T-4",  0, "Birthday cake", "confirmed"),
  mkRes(18, 8, "David Nguyen",      "+1 (206) 555-0834", "T-8",  0, "Anniversary", "confirmed"),
  mkRes(19, 2, "Tom Bradford",      "+1 (404) 555-0741", "T-9",  0, "", "confirmed"),
  mkRes(19, 4, "Priya Singh",       "+1 (773) 555-0182", "T-5",  0, "Nut allergy!", "confirmed"),
  mkRes(20, 10,"Chris Almonte",     "+1 (858) 555-0558", "T-12", 0, "Corporate dinner", "confirmed"),
  mkRes(12, 4, "Sarah Chen",        "+1 (212) 555-0300", "T-3",  1, "", "confirmed"),
  mkRes(19, 6, "Robert Davis",      "+1 (646) 555-0411", "T-7",  1, "Outdoor pref.", "confirmed"),
  mkRes(12, 2, "Anna Wilson",       "+1 (917) 555-0522", "T-2",  2, "", "pending"),
  mkRes(18, 4, "Michael Brown",     "+1 (312) 555-0633", "T-4",  2, "", "pending"),
  mkRes(19, 2, "Lisa Martinez",     "+1 (415) 555-0744", "T-1",  3, "", "pending"),
];

const STATUS_META = {
  confirmed: { label: "Confirmed", color: "#22c55e", bg: "rgba(34,197,94,0.1)"   },
  pending:   { label: "Pending",   color: "#f59e0b", bg: "rgba(245,158,11,0.1)"  },
  seated:    { label: "Seated",    color: "#3b82f6", bg: "rgba(59,130,246,0.1)"  },
  cancelled: { label: "Cancelled", color: "#ef4444", bg: "rgba(239,68,68,0.1)"   },
};

const HOURS = ["11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30","17:00","17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00","21:30"];

// ── New reservation form ──────────────────────────────────────────────────────

function NewReservationForm({ onSave, onClose }) {
  const [form, setForm] = useState({ name: "", phone: "", partySize: 2, date: "", time: "18:00", table: "", special: "" });
  function set(k, v) { setForm(f => ({ ...f, [k]: v })); }
  const valid = form.name && form.phone && form.date && form.time;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={onClose}>
      <div className="w-full max-w-md rounded-xl border border-stone-800/60 overflow-hidden"
        style={{ background: "var(--bg-card)" }}
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-800/50">
          <div className="text-sm font-bold" style={{ color: "var(--text-main)" }}>New Reservation</div>
          <button onClick={onClose} className="p-1.5 hover:bg-stone-800/60 rounded-lg" style={{ color: "var(--text-muted)" }}>✕</button>
        </div>
        <div className="p-5 space-y-3">
          {[
            { label: "Guest Name",   key: "name",    type: "text",   placeholder: "Full name"         },
            { label: "Phone",        key: "phone",   type: "tel",    placeholder: "+1 (___) ___-____" },
          ].map(f => (
            <div key={f.key}>
              <label className="text-[10px] mb-1 block font-medium" style={{ color: "var(--text-muted)" }}>{f.label}</label>
              <input value={form[f.key]} onChange={e => set(f.key, e.target.value)} type={f.type} placeholder={f.placeholder}
                className="w-full px-3 py-2 rounded-lg text-sm border outline-none"
                style={{ background: "rgba(255,255,255,0.03)", borderColor: "#3d3530", color: "var(--text-main)" }} />
            </div>
          ))}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] mb-1 block font-medium" style={{ color: "var(--text-muted)" }}>Party Size</label>
              <select value={form.partySize} onChange={e => set("partySize", Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg text-sm border outline-none"
                style={{ background: "#0c0a08", borderColor: "#3d3530", color: "var(--text-main)" }}>
                {[1,2,3,4,5,6,7,8,10,12].map(n => <option key={n}>{n}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] mb-1 block font-medium" style={{ color: "var(--text-muted)" }}>Table</label>
              <select value={form.table} onChange={e => set("table", e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm border outline-none"
                style={{ background: "#0c0a08", borderColor: "#3d3530", color: "var(--text-main)" }}>
                <option value="">Auto-assign</option>
                {TABLES.filter(t => t.seats >= form.partySize).map(t => (
                  <option key={t.id} value={t.id}>{t.id} ({t.seats} seats, {t.zone})</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] mb-1 block font-medium" style={{ color: "var(--text-muted)" }}>Date</label>
              <input type="date" value={form.date} onChange={e => set("date", e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm border outline-none"
                style={{ background: "rgba(255,255,255,0.03)", borderColor: "#3d3530", color: "var(--text-main)" }} />
            </div>
            <div>
              <label className="text-[10px] mb-1 block font-medium" style={{ color: "var(--text-muted)" }}>Time</label>
              <select value={form.time} onChange={e => set("time", e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm border outline-none"
                style={{ background: "#0c0a08", borderColor: "#3d3530", color: "var(--text-main)" }}>
                {HOURS.map(h => <option key={h}>{h}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-[10px] mb-1 block font-medium" style={{ color: "var(--text-muted)" }}>Special Requests</label>
            <input value={form.special} onChange={e => set("special", e.target.value)} placeholder="Allergies, celebration, seating preference…"
              className="w-full px-3 py-2 rounded-lg text-sm border outline-none"
              style={{ background: "rgba(255,255,255,0.03)", borderColor: "#3d3530", color: "var(--text-main)" }} />
          </div>
          <button disabled={!valid} onClick={() => { onSave(form); onClose(); }}
            className="w-full py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-40"
            style={{ background: "var(--accent)", color: "#0c0a08" }}>
            Confirm Reservation
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function ReservationsPage() {
  const [reservations, setReservations] = useState(RESERVATIONS);
  const [dateOffset, setDateOffset]     = useState(0);
  const [search, setSearch]             = useState("");
  const [showForm, setShowForm]         = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");

  const viewDate = new Date(today);
  viewDate.setDate(viewDate.getDate() + dateOffset);

  // Filter to view date
  const dayRes = reservations.filter(r => {
    const same = r.time.toDateString() === viewDate.toDateString();
    const matchSearch = !search || r.name.toLowerCase().includes(search.toLowerCase()) || r.phone.includes(search);
    const matchStatus = statusFilter === "all" || r.status === statusFilter;
    return same && matchSearch && matchStatus;
  });

  // Sort by time
  dayRes.sort((a, b) => a.time - b.time);

  // Group by hour slot
  const grouped = {};
  dayRes.forEach(r => {
    const key = r.time.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(r);
  });

  function changeStatus(id, status) {
    setReservations(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  }

  function addReservation(form) {
    const d = new Date(`${form.date}T${form.time}`);
    setReservations(prev => [...prev, {
      id: _rid++, name: form.name, phone: form.phone,
      partySize: form.partySize, table: form.table || "T-3",
      time: d, special: form.special, status: "confirmed", channel: "manual",
    }]);
  }

  // Table availability for the day
  const takenTables = new Set(dayRes.filter(r => r.status !== "cancelled").map(r => r.table));
  const availTables = TABLES.filter(t => !takenTables.has(t.id)).length;

  const totalCovers = dayRes.filter(r => r.status !== "cancelled").reduce((a, r) => a + r.partySize, 0);

  return (
    <main className="p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(167,139,250,0.1)" }}>
            <CalendarDays size={17} style={{ color: "#a78bfa" }} />
          </div>
          <div>
            <h1 className="text-lg font-bold" style={{ color: "var(--text-main)" }}>Reservations</h1>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Table bookings · {dd(viewDate)}</p>
          </div>
        </div>
        <button onClick={() => setShowForm(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90"
          style={{ background: "var(--accent)", color: "#0c0a08" }}>
          <Plus size={14} /> New Reservation
        </button>
      </div>

      {/* Date nav + stats */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <button onClick={() => setDateOffset(d => d - 1)}
            className="p-1.5 rounded-lg hover:bg-stone-800/60 transition-colors" style={{ color: "var(--text-muted)" }}>
            <ChevronLeft size={16} />
          </button>
          <span className="text-sm font-semibold px-3 py-1.5 rounded-lg border border-stone-800/40"
            style={{ background: "var(--bg-card)", color: "var(--text-main)", minWidth: 170, textAlign: "center" }}>
            {dateOffset === 0 ? "Today — " : dateOffset === 1 ? "Tomorrow — " : ""}{dd(viewDate)}
          </span>
          <button onClick={() => setDateOffset(d => d + 1)}
            className="p-1.5 rounded-lg hover:bg-stone-800/60 transition-colors" style={{ color: "var(--text-muted)" }}>
            <ChevronRight size={16} />
          </button>
        </div>
        <div className="flex items-center gap-3">
          {[
            { label: "Reservations", val: dayRes.filter(r => r.status !== "cancelled").length, color: "#a78bfa" },
            { label: "Covers",       val: totalCovers, color: "var(--accent)" },
            { label: "Tables Free",  val: `${availTables}/${TABLES.length}`, color: "#4ade80" },
          ].map(s => (
            <div key={s.label} className="text-center px-3 py-1.5 rounded-lg border border-stone-800/40"
              style={{ background: "var(--bg-card)" }}>
              <div className="text-sm font-bold leading-none" style={{ color: s.color }}>{s.val}</div>
              <div className="text-[9px] mt-0.5" style={{ color: "var(--text-muted)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        <div className="relative">
          <Search size={11} className="absolute left-2 top-1/2 -translate-y-1/2" style={{ color: "var(--text-dim)" }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search guest…"
            className="pl-7 pr-3 py-1.5 rounded-lg text-[11px] border outline-none w-44"
            style={{ background: "var(--bg-card)", borderColor: "#3d3530", color: "var(--text-main)" }} />
        </div>
        <div className="flex rounded-lg overflow-hidden border border-stone-800/60">
          {["all", ...Object.keys(STATUS_META)].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className="px-3 py-1.5 text-[10px] font-medium capitalize transition-colors"
              style={{ background: statusFilter === s ? "rgba(167,139,250,0.12)" : "transparent",
                       color: statusFilter === s ? "#a78bfa" : "var(--text-muted)" }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Reservation list grouped by time */}
      {Object.keys(grouped).length === 0 ? (
        <div className="rounded-xl border border-stone-800/40 flex flex-col items-center justify-center py-16 gap-2"
          style={{ background: "var(--bg-card)" }}>
          <CalendarDays size={28} style={{ color: "var(--text-dim)" }} />
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>No reservations {dateOffset === 0 ? "today" : "this day"}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {Object.entries(grouped).map(([time, res]) => (
            <div key={time}>
              <div className="flex items-center gap-2 mb-2">
                <div className="h-px flex-1 bg-stone-800/60" />
                <span className="text-[10px] font-bold px-2 py-0.5 rounded font-mono"
                  style={{ background: "rgba(245,158,11,0.1)", color: "var(--accent)" }}>
                  🕐 {time}
                </span>
                <div className="h-px flex-1 bg-stone-800/60" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2">
                {res.map(r => {
                  const meta = STATUS_META[r.status];
                  return (
                    <div key={r.id}
                      className="rounded-xl border p-4 transition-colors"
                      style={{ background: "var(--bg-card)", borderColor: r.status === "cancelled" ? "rgba(239,68,68,0.2)" : "rgba(255,255,255,0.05)" }}>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <div className="text-sm font-semibold" style={{ color: "var(--text-main)" }}>{r.name}</div>
                          <div className="text-[10px]" style={{ color: "var(--text-muted)" }}>{r.phone}</div>
                        </div>
                        <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap"
                          style={{ background: meta.bg, color: meta.color }}>{meta.label}</span>
                      </div>
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <span className="flex items-center gap-1 text-[11px]" style={{ color: "var(--text-muted)" }}>
                          <Users size={10} /> {r.partySize} guests
                        </span>
                        <span className="flex items-center gap-1 text-[11px]" style={{ color: "var(--text-muted)" }}>
                          <Utensils size={10} /> {r.table || "TBD"}
                        </span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded"
                          style={{ background: r.channel === "phone" ? "rgba(245,158,11,0.08)" : "rgba(96,165,250,0.08)",
                                   color: r.channel === "phone" ? "#f59e0b" : "#60a5fa" }}>
                          {r.channel === "phone" ? "📞" : "🌐"} {r.channel}
                        </span>
                      </div>
                      {r.special && (
                        <div className="text-[10px] px-2 py-1 rounded mb-2"
                          style={{ background: "rgba(245,158,11,0.06)", color: "#d97706" }}>
                          ⚠ {r.special}
                        </div>
                      )}
                      {r.status !== "cancelled" && r.status !== "seated" && (
                        <div className="flex items-center gap-1.5">
                          {r.status === "pending" && (
                            <button onClick={() => changeStatus(r.id, "confirmed")}
                              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[9px] font-semibold hover:opacity-80 transition-opacity"
                              style={{ background: "rgba(34,197,94,0.1)", color: "#4ade80" }}>
                              <Check size={9} /> Confirm
                            </button>
                          )}
                          <button onClick={() => changeStatus(r.id, "seated")}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[9px] font-semibold hover:opacity-80 transition-opacity"
                            style={{ background: "rgba(59,130,246,0.1)", color: "#60a5fa" }}>
                            <Utensils size={9} /> Seat
                          </button>
                          <button onClick={() => changeStatus(r.id, "cancelled")}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[9px] font-semibold hover:bg-red-900/30 transition-colors ml-auto"
                            style={{ color: "#f87171" }}>
                            <X size={9} /> Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && <NewReservationForm onSave={addReservation} onClose={() => setShowForm(false)} />}
    </main>
  );
}
