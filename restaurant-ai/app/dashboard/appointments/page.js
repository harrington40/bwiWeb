"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  CalendarDays,
  Scissors,
  Users,
  Sparkles,
  UserRound,
  Activity,
  BadgeCheck,
  ShieldAlert,
  Target,
} from "lucide-react";

const APPOINTMENT_FLOW = [
  {
    id: "booked",
    step: "Step 01",
    title: "Booked",
    detail: "Phone capture and intent detection",
    color: "#f59e0b",
    bg: "linear-gradient(180deg, rgba(245,158,11,0.3), rgba(234,88,12,0.2))",
    border: "rgba(245,158,11,0.45)",
  },
  {
    id: "confirmed",
    step: "Step 02",
    title: "Confirmed",
    detail: "Attendance probability validated",
    color: "#f43f5e",
    bg: "linear-gradient(180deg, rgba(244,63,94,0.28), rgba(190,24,93,0.2))",
    border: "rgba(244,63,94,0.45)",
  },
  {
    id: "allocated",
    step: "Step 03",
    title: "Allocated",
    detail: "Barber fit and load-balanced assignment",
    color: "#22d3ee",
    bg: "linear-gradient(180deg, rgba(34,211,238,0.28), rgba(14,165,233,0.2))",
    border: "rgba(34,211,238,0.45)",
  },
  {
    id: "in_service",
    step: "Step 04",
    title: "In Service",
    detail: "Chair workflow actively in progress",
    color: "#a78bfa",
    bg: "linear-gradient(180deg, rgba(167,139,250,0.3), rgba(124,58,237,0.2))",
    border: "rgba(167,139,250,0.45)",
  },
  {
    id: "completed",
    step: "Step 05",
    title: "Completed",
    detail: "Checkout, rebook offer, loyalty sync",
    color: "#4ade80",
    bg: "linear-gradient(180deg, rgba(74,222,128,0.28), rgba(16,185,129,0.2))",
    border: "rgba(74,222,128,0.45)",
  },
];

const SERVICES = [
  { id: "classic_cut", name: "Classic Cut", minutes: 30, skill: "cut" },
  { id: "skin_fade", name: "Skin Fade", minutes: 45, skill: "fade" },
  { id: "beard_trim", name: "Beard Trim", minutes: 20, skill: "beard" },
  { id: "cut_beard", name: "Cut + Beard Combo", minutes: 60, skill: "combo" },
  { id: "vip_groom", name: "VIP Grooming", minutes: 75, skill: "premium" },
];

const BARBERS = [
  { id: "b1", name: "Marco", chair: "Chair 1", rating: 4.9, skills: ["cut", "fade", "combo"] },
  { id: "b2", name: "Jamal", chair: "Chair 2", rating: 4.8, skills: ["cut", "beard", "combo"] },
  { id: "b3", name: "Rico", chair: "Chair 3", rating: 4.7, skills: ["fade", "premium", "combo"] },
  { id: "b4", name: "Luis", chair: "Chair 4", rating: 4.9, skills: ["cut", "beard", "premium"] },
  { id: "b5", name: "Noah", chair: "Chair 5", rating: 4.6, skills: ["cut", "fade", "beard"] },
];

const CLIENT_PROFILES = {
  "Ethan W.": { reliability: 0.94, flexibility: 0.72 },
  "Miles R.": { reliability: 0.83, flexibility: 0.55 },
  "Aiden T.": { reliability: 0.89, flexibility: 0.61 },
  "Jordan L.": { reliability: 0.96, flexibility: 0.48 },
  "Leo S.": { reliability: 0.86, flexibility: 0.67 },
  "Kai B.": { reliability: 0.91, flexibility: 0.59 },
  "Noel P.": { reliability: 0.78, flexibility: 0.74 },
  "Isaac M.": { reliability: 0.87, flexibility: 0.53 },
  "Alex C.": { reliability: 0.92, flexibility: 0.46 },
  "Nate J.": { reliability: 0.90, flexibility: 0.58 },
  "Ryan K.": { reliability: 0.88, flexibility: 0.66 },
  "David H.": { reliability: 0.84, flexibility: 0.51 },
  "Aaron F.": { reliability: 0.81, flexibility: 0.63 },
  "Chris N.": { reliability: 0.93, flexibility: 0.47 },
  "Victor D.": { reliability: 0.85, flexibility: 0.69 },
};

const OPEN_MIN = 9 * 60;
const CLOSE_MIN = 20 * 60;
const SLOT_MIN = 30;
const SLOT_COUNT = (CLOSE_MIN - OPEN_MIN) / SLOT_MIN;

const INITIAL_APPOINTMENTS = [
  { id: "a1", barberId: "b1", client: "Ethan W.", serviceId: "skin_fade", start: 9 * 60 + 0 },
  { id: "a2", barberId: "b2", client: "Miles R.", serviceId: "beard_trim", start: 9 * 60 + 30 },
  { id: "a3", barberId: "b3", client: "Aiden T.", serviceId: "cut_beard", start: 10 * 60 + 0 },
  { id: "a4", barberId: "b4", client: "Jordan L.", serviceId: "classic_cut", start: 10 * 60 + 30 },
  { id: "a5", barberId: "b5", client: "Leo S.", serviceId: "vip_groom", start: 11 * 60 + 0 },
  { id: "a6", barberId: "b1", client: "Kai B.", serviceId: "beard_trim", start: 12 * 60 + 0 },
  { id: "a7", barberId: "b2", client: "Noel P.", serviceId: "classic_cut", start: 12 * 60 + 30 },
  { id: "a8", barberId: "b3", client: "Isaac M.", serviceId: "skin_fade", start: 13 * 60 + 0 },
  { id: "a9", barberId: "b4", client: "Alex C.", serviceId: "cut_beard", start: 13 * 60 + 30 },
  { id: "a10", barberId: "b5", client: "Nate J.", serviceId: "beard_trim", start: 14 * 60 + 0 },
  { id: "a11", barberId: "b1", client: "Ryan K.", serviceId: "classic_cut", start: 15 * 60 + 0 },
  { id: "a12", barberId: "b2", client: "David H.", serviceId: "vip_groom", start: 16 * 60 + 0 },
  { id: "a13", barberId: "b3", client: "Aaron F.", serviceId: "beard_trim", start: 16 * 60 + 30 },
  { id: "a14", barberId: "b4", client: "Chris N.", serviceId: "skin_fade", start: 17 * 60 + 0 },
  { id: "a15", barberId: "b5", client: "Victor D.", serviceId: "classic_cut", start: 18 * 60 + 0 },
];

function serviceById(id) {
  return SERVICES.find((s) => s.id === id);
}

function toSlotIndex(minute) {
  return Math.floor((minute - OPEN_MIN) / SLOT_MIN);
}

function slotToMinute(slot) {
  return OPEN_MIN + slot * SLOT_MIN;
}

function minuteLabel(minute) {
  const h24 = Math.floor(minute / 60);
  const m = minute % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

function slotLabel(slot) {
  return minuteLabel(slotToMinute(slot));
}

function buildOccupancy(appointments) {
  const map = Object.fromEntries(BARBERS.map((b) => [b.id, Array(SLOT_COUNT).fill(null)]));

  for (const appt of appointments) {
    const service = serviceById(appt.serviceId);
    if (!service) continue;
    const startIdx = toSlotIndex(appt.start);
    const durSlots = Math.ceil(service.minutes / SLOT_MIN);
    for (let i = startIdx; i < startIdx + durSlots && i < SLOT_COUNT; i += 1) {
      map[appt.barberId][i] = appt.id;
    }
  }

  return map;
}

function demandPressureBySlot(appointments) {
  const pressure = Array(SLOT_COUNT).fill(0);
  for (const appt of appointments) {
    const idx = toSlotIndex(appt.start);
    for (let offset = -1; offset <= 1; offset += 1) {
      const t = idx + offset;
      if (t >= 0 && t < SLOT_COUNT) {
        pressure[t] += offset === 0 ? 1 : 0.45;
      }
    }
  }
  const max = Math.max(...pressure, 1);
  return pressure.map((v) => v / max);
}

function barberLoadMap(occupancy) {
  const entries = Object.entries(occupancy).map(([barberId, slots]) => {
    const busy = slots.filter(Boolean).length;
    return [barberId, busy / SLOT_COUNT];
  });
  return Object.fromEntries(entries);
}

function isBlockFree(occupancy, barberId, startSlot, durSlots) {
  for (let i = 0; i < durSlots; i += 1) {
    const s = startSlot + i;
    if (s >= SLOT_COUNT || occupancy[barberId][s]) return false;
  }
  return true;
}

function contiguousGapScore(occupancy, barberId, startSlot, durSlots) {
  const leftBusy = startSlot > 0 ? Boolean(occupancy[barberId][startSlot - 1]) : false;
  const rightBusy = startSlot + durSlots < SLOT_COUNT ? Boolean(occupancy[barberId][startSlot + durSlots]) : false;
  if (leftBusy && rightBusy) return 1;
  if (leftBusy || rightBusy) return 0.6;
  return 0.25;
}

function windowRange(windowMode) {
  if (windowMode === "morning") return [0, 8];
  if (windowMode === "midday") return [6, 15];
  if (windowMode === "evening") return [14, SLOT_COUNT - 1];
  return [0, SLOT_COUNT - 1];
}

function strategyWeights(strategy) {
  if (strategy === "fastest") {
    return { rating: 0.15, balance: 0.22, gap: 0.30, demand: -0.25, reliability: 0.08 };
  }
  if (strategy === "premium") {
    return { rating: 0.44, balance: 0.15, gap: 0.13, demand: -0.14, reliability: 0.14 };
  }
  return { rating: 0.28, balance: 0.26, gap: 0.22, demand: -0.16, reliability: 0.08 };
}

function smartRecommend({ service, occupancy, appointments, strategy, windowMode }) {
  const durSlots = Math.ceil(service.minutes / SLOT_MIN);
  const [startMin, endMax] = windowRange(windowMode);
  const demandPressure = demandPressureBySlot(appointments);
  const barberLoad = barberLoadMap(occupancy);
  const avgLoad = Object.values(barberLoad).reduce((a, v) => a + v, 0) / BARBERS.length;
  const w = strategyWeights(strategy);
  const options = [];

  for (let slot = startMin; slot <= endMax; slot += 1) {
    for (const barber of BARBERS) {
      if (!barber.skills.includes(service.skill) && service.skill !== "combo") continue;
      if (!isBlockFree(occupancy, barber.id, slot, durSlots)) continue;

      const loadDelta = Math.max(0, avgLoad - barberLoad[barber.id]);
      const balanceScore = Math.min(1, loadDelta * 2.4);
      const ratingScore = barber.rating / 5;
      const gapScore = contiguousGapScore(occupancy, barber.id, slot, durSlots);
      const demandScore = 1 - demandPressure[slot];

      const nearbyClient = appointments.find((a) => a.barberId === barber.id);
      const reliability = nearbyClient
        ? CLIENT_PROFILES[nearbyClient.client]?.reliability ?? 0.85
        : 0.9;

      const composite =
        ratingScore * w.rating +
        balanceScore * w.balance +
        gapScore * w.gap +
        demandScore * w.demand +
        reliability * w.reliability;

      const confidence = Math.max(0.58, Math.min(0.98, 0.74 + composite * 0.34));

      const reasons = [];
      if (ratingScore > 0.95) reasons.push("top rated");
      if (balanceScore > 0.35) reasons.push("evens barber load");
      if (gapScore > 0.7) reasons.push("fills schedule gap");
      if (demandScore > 0.65) reasons.push("lower rush pressure");
      if (reliability > 0.9) reasons.push("high attendance pattern");

      options.push({
        slot,
        start: slotLabel(slot),
        end: minuteLabel(slotToMinute(slot) + service.minutes),
        barber,
        confidence,
        score: composite,
        reasons: reasons.slice(0, 3),
      });
    }
  }

  return options
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .sort((a, b) => a.slot - b.slot);
}

function buildOptimizationSignals({ occupancy }) {
  const signals = [];
  const loads = BARBERS.map((b) => ({
    barber: b,
    busy: occupancy[b.id].filter(Boolean).length,
  }));
  const avgBusy = loads.reduce((a, v) => a + v.busy, 0) / loads.length;

  for (const { barber, busy } of loads) {
    const loadRatio = busy / SLOT_COUNT;
    if (busy - avgBusy >= 2.5) {
      signals.push({
        type: "overload",
        barber: barber.name,
        text: `${barber.name} is overloaded. Re-route 1 medium service to a lower-load chair.`,
        strength: Math.min(99, Math.round(60 + loadRatio * 40)),
      });
    }
    if (avgBusy - busy >= 2.5) {
      signals.push({
        type: "underuse",
        barber: barber.name,
        text: `${barber.name} has spare capacity. Pull forward waitlist appointments.`,
        strength: Math.min(99, Math.round(58 + (1 - loadRatio) * 38)),
      });
    }

    let gaps = 0;
    for (let i = 1; i < SLOT_COUNT - 1; i += 1) {
      if (!occupancy[barber.id][i] && occupancy[barber.id][i - 1] && occupancy[barber.id][i + 1]) gaps += 1;
    }
    if (gaps >= 1) {
      signals.push({
        type: "fragment",
        barber: barber.name,
        text: `${barber.name} has fragmented schedule blocks. Prefer compact bookings around existing slots.`,
        strength: Math.min(99, 64 + gaps * 8),
      });
    }
  }

  return signals.slice(0, 6);
}

function stageFromStart(minute) {
  if (minute < 11 * 60) return "booked";
  if (minute < 13 * 60) return "confirmed";
  if (minute < 15 * 60) return "allocated";
  if (minute < 17 * 60) return "in_service";
  return "completed";
}

function Kpi({ icon: Icon, label, value, hint, color, bg }) {
  return (
    <div className="rounded-xl border border-stone-800/50 p-4" style={{ background: "var(--bg-card)" }}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[11px]" style={{ color: "var(--text-muted)" }}>{label}</div>
          <div className="text-2xl font-bold mt-1" style={{ color: "var(--text-main)" }}>{value}</div>
          <div className="text-[10px] mt-1" style={{ color }}>{hint}</div>
        </div>
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: bg }}>
          <Icon size={16} style={{ color }} />
        </div>
      </div>
    </div>
  );
}

export default function AppointmentsPage() {
  const [serviceId, setServiceId] = useState("skin_fade");
  const [windowMode, setWindowMode] = useState("all_day");
  const [strategy, setStrategy] = useState("balanced");

  const service = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0];

  const occupancy = useMemo(() => buildOccupancy(INITIAL_APPOINTMENTS), []);

  const recommendations = useMemo(
    () => smartRecommend({ service, occupancy, appointments: INITIAL_APPOINTMENTS, strategy, windowMode }),
    [service, occupancy, strategy, windowMode]
  );

  const optimizationSignals = useMemo(
    () => buildOptimizationSignals({ occupancy }),
    [occupancy]
  );

  const activeAppointments = INITIAL_APPOINTMENTS.length;
  const occupiedSlots = Object.values(occupancy).flat().filter(Boolean).length;
  const maxSlots = BARBERS.length * SLOT_COUNT;
  const utilization = Math.round((occupiedSlots / maxSlots) * 100);
  const avgServiceMinutes = Math.round(
    INITIAL_APPOINTMENTS.reduce((a, appt) => a + (serviceById(appt.serviceId)?.minutes || 30), 0) /
      INITIAL_APPOINTMENTS.length
  );
  const avgFit = recommendations.length
    ? Math.round(recommendations.reduce((a, r) => a + r.confidence, 0) / recommendations.length * 100)
    : 0;

  const upcoming = INITIAL_APPOINTMENTS
    .slice()
    .sort((a, b) => a.start - b.start)
    .map((appt) => {
      const svc = serviceById(appt.serviceId);
      const barber = BARBERS.find((b) => b.id === appt.barberId);
      return {
        ...appt,
        serviceName: svc?.name ?? "Service",
        minutes: svc?.minutes ?? 30,
        barberName: barber?.name ?? "Barber",
      };
    });

  const stageCounts = useMemo(() => {
    const initial = APPOINTMENT_FLOW.reduce((acc, item) => {
      acc[item.id] = 0;
      return acc;
    }, {});
    for (const appt of INITIAL_APPOINTMENTS) {
      const stage = stageFromStart(appt.start);
      initial[stage] += 1;
    }
    return initial;
  }, []);

  return (
    <main className="p-6 space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(34,211,238,0.16)", boxShadow: "0 0 0 1px rgba(34,211,238,0.22)" }}>
            <CalendarDays size={18} style={{ color: "var(--accent)" }} />
          </div>
          <div>
            <h1 className="text-lg font-bold" style={{ color: "var(--text-main)" }}>Appointments</h1>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              Algorithmic slot optimization, barber load balancing, and conflict-aware scheduling
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-full font-semibold"
            style={{ background: "rgba(52,211,153,0.12)", color: "var(--accent-green)", border: "1px solid rgba(52,211,153,0.22)" }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--accent-green)" }} />
            Optimization Live
          </span>
          <span className="flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-full font-semibold"
            style={{ background: "rgba(34,211,238,0.12)", color: "var(--accent)", border: "1px solid rgba(34,211,238,0.22)" }}>
            <Target size={10} />
            Smart Allocator On
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <Kpi icon={Users} label="Active Barbers" value={String(BARBERS.length)} hint="All chairs online" color="#34d399" bg="rgba(52,211,153,0.12)" />
        <Kpi icon={Scissors} label="Booked Today" value={String(activeAppointments)} hint="Across all services" color="#22d3ee" bg="rgba(34,211,238,0.12)" />
        <Kpi icon={Activity} label="Chair Utilization" value={`${utilization}%`} hint="Balanced by algorithm" color="#60a5fa" bg="rgba(96,165,250,0.12)" />
        <Kpi icon={BadgeCheck} label="Avg Slot Fit" value={`${avgFit}%`} hint={`${avgServiceMinutes}m avg service`} color="#f472b6" bg="rgba(244,114,182,0.12)" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <section className="xl:col-span-2 rounded-xl border border-stone-800/50 p-4" style={{ background: "var(--bg-card)" }}>
          <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
            <h2 className="text-sm font-semibold flex items-center gap-2" style={{ color: "var(--text-main)" }}>
              <Sparkles size={14} style={{ color: "var(--accent)" }} />
              Smart Appointment Optimizer
            </h2>
            <span className="text-[10px] px-2 py-1 rounded-full" style={{ background: "rgba(34,211,238,0.14)", color: "var(--accent)", border: "1px solid rgba(34,211,238,0.25)" }}>
              score = rating + balance + gap + pressure + reliability
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-3">
            <div>
              <label className="text-[10px] font-medium mb-1 block" style={{ color: "var(--text-muted)" }}>Service</label>
              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm border outline-none"
                style={{ background: "rgba(34,211,238,0.08)", borderColor: "rgba(34,211,238,0.35)", color: "var(--text-main)" }}
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>{s.name} ({s.minutes}m)</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[10px] font-medium mb-1 block" style={{ color: "var(--text-muted)" }}>Preferred Window</label>
              <select
                value={windowMode}
                onChange={(e) => setWindowMode(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm border outline-none"
                style={{ background: "rgba(34,211,238,0.08)", borderColor: "rgba(34,211,238,0.35)", color: "var(--text-main)" }}
              >
                <option value="all_day">All Day</option>
                <option value="morning">Morning</option>
                <option value="midday">Midday</option>
                <option value="evening">Evening</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-medium mb-1 block" style={{ color: "var(--text-muted)" }}>Optimization Mode</label>
              <select
                value={strategy}
                onChange={(e) => setStrategy(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm border outline-none"
                style={{ background: "rgba(34,211,238,0.08)", borderColor: "rgba(34,211,238,0.35)", color: "var(--text-main)" }}
              >
                <option value="balanced">Balanced</option>
                <option value="fastest">Fastest Throughput</option>
                <option value="premium">Premium Experience</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            {recommendations.map((r) => (
              <div
                key={`${r.slot}-${r.barber.id}`}
                className="rounded-lg border px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5"
                style={{ borderColor: "rgba(34,211,238,0.3)", background: "linear-gradient(135deg, rgba(34,211,238,0.12), rgba(96,165,250,0.08))", boxShadow: "inset 0 0 0 1px rgba(34,211,238,0.12)" }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[12px] font-semibold" style={{ color: "var(--text-main)" }}>{r.start} - {r.end}</div>
                    <div className="text-[10px]" style={{ color: "var(--text-muted)" }}>{r.barber.name} - {r.barber.chair}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] font-bold" style={{ color: "var(--accent)" }}>{Math.round(r.confidence * 100)}%</div>
                    <div className="text-[9px]" style={{ color: "var(--text-muted)" }}>allocation fit</div>
                  </div>
                </div>
                <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
                  {r.reasons.map((reason) => (
                    <span key={reason} className="text-[9px] px-1.5 py-0.5 rounded-full"
                      style={{ color: "#67e8f9", background: "rgba(34,211,238,0.14)", border: "1px solid rgba(34,211,238,0.22)" }}>
                      {reason}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-stone-800/50 p-4" style={{ background: "var(--bg-card)" }}>
          <h2 className="text-sm font-semibold flex items-center gap-2 mb-3" style={{ color: "var(--text-main)" }}>
            <ShieldAlert size={14} style={{ color: "#f59e0b" }} />
            Algorithm Signals
          </h2>

          <div className="space-y-2">
            {optimizationSignals.map((sig, idx) => (
              <div key={`${sig.barber}-${idx}`} className="rounded-lg border px-3 py-2"
                style={{
                  borderColor: sig.type === "overload" ? "rgba(239,68,68,0.28)" : "rgba(34,211,238,0.22)",
                  background: sig.type === "overload" ? "rgba(239,68,68,0.08)" : "rgba(34,211,238,0.08)",
                }}>
                <div className="text-[10px] font-semibold" style={{ color: sig.type === "overload" ? "#fca5a5" : "#67e8f9" }}>
                  {sig.barber} · {sig.strength}%
                </div>
                <div className="text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>{sig.text}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <section className="xl:col-span-2 rounded-xl border border-stone-800/50 p-4" style={{ background: "var(--bg-card)" }}>
          <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
            <h2 className="text-sm font-semibold flex items-center gap-2" style={{ color: "var(--text-main)" }}>
              <Sparkles size={14} style={{ color: "#f59e0b" }} />
              Appointment Flow Infographic
            </h2>
            <span className="text-[10px] px-2 py-1 rounded-full" style={{ background: "rgba(245,158,11,0.14)", color: "#fdba74", border: "1px solid rgba(245,158,11,0.25)" }}>
              live stage distribution
            </span>
          </div>

          <div className="rounded-xl overflow-hidden border" style={{ borderColor: "rgba(34,211,238,0.25)", boxShadow: "0 0 0 1px rgba(34,211,238,0.12)" }}>
            <Image
              src="/appointments-infographic.svg"
              alt="Appointment flow infographic"
              width={1200}
              height={340}
              className="w-full h-auto"
              priority
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-2 mt-3">
            {APPOINTMENT_FLOW.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border p-3 relative overflow-hidden"
                style={{
                  background: item.bg,
                  borderColor: item.border,
                }}
              >
                <div className="absolute -right-3 -top-3 w-12 h-12 rounded-full" style={{ background: "rgba(255,255,255,0.11)" }} />
                <div className="text-[10px] font-semibold" style={{ color: item.color }}>{item.step}</div>
                <div className="text-sm font-bold mt-0.5" style={{ color: "var(--text-main)" }}>{item.title}</div>
                <div className="text-xl font-black mt-2" style={{ color: "var(--text-main)" }}>{stageCounts[item.id]}</div>
                <div className="text-[10px] mt-1 leading-relaxed" style={{ color: "var(--text-muted)" }}>{item.detail}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-stone-800/50 p-4" style={{ background: "var(--bg-card)" }}>
          <h2 className="text-sm font-semibold flex items-center gap-2 mb-3" style={{ color: "var(--text-main)" }}>
            <BadgeCheck size={14} style={{ color: "var(--accent)" }} />
            Upcoming Queue
          </h2>
          <div className="space-y-2 max-h-[430px] overflow-y-auto pr-1">
            {upcoming.map((appt) => {
              const reliability = CLIENT_PROFILES[appt.client]?.reliability ?? 0.86;
              const risk = reliability < 0.84 ? "moderate" : "low";
              return (
                <div key={appt.id} className="rounded-lg border px-3 py-2"
                  style={{ borderColor: "rgba(34,211,238,0.3)", background: "linear-gradient(140deg, rgba(34,211,238,0.12), rgba(96,165,250,0.08))" }}>
                  <div className="flex items-center justify-between">
                    <div className="text-[11px] font-semibold" style={{ color: "var(--text-main)" }}>{slotLabel(toSlotIndex(appt.start))}</div>
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full" style={{ background: "rgba(34,211,238,0.2)", color: "var(--accent)" }}>{appt.minutes}m</span>
                  </div>
                  <div className="text-[11px] mt-1" style={{ color: "var(--text-main)" }}>{appt.client}</div>
                  <div className="text-[9px] mt-0.5 flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                    <UserRound size={10} /> {appt.barberName} - {appt.serviceName}
                  </div>
                  <div className="mt-1 text-[9px]" style={{ color: risk === "moderate" ? "#fca5a5" : "#67e8f9" }}>
                    no-show risk: {risk}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
