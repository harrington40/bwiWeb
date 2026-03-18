"use client";

import { useState } from "react";
import {
  Settings, Store, Clock, Phone, Mic2, Sliders, Bell,
  Globe, Save, ChevronDown, ChevronUp, Check,
} from "lucide-react";

// ── Section accordion ──────────────────────────────────────────────────────────

function Section({ icon: Icon, title, accent = "#f59e0b", children }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="rounded-xl border border-stone-800/40 overflow-hidden" style={{ background: "var(--bg-card)" }}>
      <button onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-stone-800/30 transition-colors">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${accent}18` }}>
            <Icon size={14} style={{ color: accent }} />
          </div>
          <span className="text-sm font-semibold" style={{ color: "var(--text-main)" }}>{title}</span>
        </div>
        {open ? <ChevronUp size={14} style={{ color: "var(--text-muted)" }} /> : <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />}
      </button>
      {open && <div className="px-5 pb-5 space-y-3">{children}</div>}
    </div>
  );
}

// ── Field components ──────────────────────────────────────────────────────────

function Field({ label, children }) {
  return (
    <div>
      <label className="text-[10px] font-medium mb-1 block" style={{ color: "var(--text-muted)" }}>{label}</label>
      {children}
    </div>
  );
}

function Input({ value, onChange, ...props }) {
  return (
    <input value={value} onChange={onChange}
      className="w-full px-3 py-2 rounded-lg text-sm border outline-none"
      style={{ background: "rgba(255,255,255,0.03)", borderColor: "#3d3530", color: "var(--text-main)" }}
      {...props} />
  );
}

function Textarea({ value, onChange, rows = 3, ...props }) {
  return (
    <textarea value={value} onChange={onChange} rows={rows}
      className="w-full px-3 py-2 rounded-lg text-sm border outline-none resize-none"
      style={{ background: "rgba(255,255,255,0.03)", borderColor: "#3d3530", color: "var(--text-main)" }}
      {...props} />
  );
}

function Toggle({ value, onChange, label }) {
  return (
    <label className="flex items-center justify-between cursor-pointer">
      <span className="text-sm" style={{ color: "var(--text-main)" }}>{label}</span>
      <div onClick={onChange} className="relative w-10 h-5 rounded-full transition-colors cursor-pointer"
        style={{ background: value ? "var(--accent)" : "#3d3530" }}>
        <div className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform"
          style={{ left: value ? "calc(100% - 18px)" : "2px" }} />
      </div>
    </label>
  );
}

function SaveBanner({ saved }) {
  if (!saved) return null;
  return (
    <div className="fixed bottom-5 right-5 flex items-center gap-2 px-4 py-2.5 rounded-xl shadow-xl z-50 text-sm font-semibold"
      style={{ background: "#22c55e", color: "#0c0a08" }}>
      <Check size={14} /> Settings saved
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);

  // Restaurant info
  const [info, setInfo] = useState({
    name: "The Rustic Fork",
    address: "142 Heritage Lane, Brooklyn, NY 11201",
    phone: "+1 (718) 555-0194",
    email: "hello@therusticfork.com",
    website: "therusticfork.com",
    cuisine: "Contemporary American",
    capacity: "80",
  });

  // Hours
  const [hours, setHours] = useState({
    Mon: { open: "11:00", close: "22:00", closed: false },
    Tue: { open: "11:00", close: "22:00", closed: false },
    Wed: { open: "11:00", close: "22:00", closed: false },
    Thu: { open: "11:00", close: "23:00", closed: false },
    Fri: { open: "11:00", close: "23:30", closed: false },
    Sat: { open: "10:00", close: "23:30", closed: false },
    Sun: { open: "10:00", close: "21:00", closed: false },
  });

  // AI config
  const [ai, setAi] = useState({
    voice: "nova",
    greeting: "Thank you for calling The Rustic Fork! I'm your AI assistant. I can help you place an order, check the menu, or book a table. How can I help you today?",
    confidence: 85,
    escalate: true,
    orderConfirm: true,
    recordCalls: true,
    maxQueueLen: 10,
    maxWaitSec: 120,
  });

  // Notifications
  const [notifs, setNotifs] = useState({
    newOrder: true,
    newReservation: true,
    missedCall: true,
    lowStock: false,
    dailySummary: true,
    emailDigest: false,
  });

  // Integration
  const [integrations, setIntegrations] = useState({
    webhookUrl: "https://api.therusticfork.com/webhook/orders",
    posEnabled: true,
    onlineEnabled: true,
    twilioSid: "AC••••••••••••••••••••••••••••0a2f",
  });

  function setI(k, v) { setInfo(p => ({ ...p, [k]: v })); }
  function setAI(k, v) { setAi(p => ({ ...p, [k]: v })); }
  function setN(k, v)  { setNotifs(p => ({ ...p, [k]: v })); }
  function setHr(day, k, v) { setHours(p => ({ ...p, [day]: { ...p[day], [k]: v } })); }
  function setInt(k, v) { setIntegrations(p => ({ ...p, [k]: v })); }

  function save() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  const VOICES = [
    { id: "nova",   label: "Nova — Friendly & warm (recommended)" },
    { id: "echo",   label: "Echo — Clear & professional"          },
    { id: "onyx",   label: "Onyx — Deep & authoritative"          },
    { id: "shimmer",label: "Shimmer — Bright & energetic"         },
    { id: "fable",  label: "Fable — Calm & reassuring"            },
  ];

  return (
    <main className="p-5 space-y-4 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(245,158,11,0.08)" }}>
            <Settings size={17} style={{ color: "var(--accent)" }} />
          </div>
          <div>
            <h1 className="text-lg font-bold" style={{ color: "var(--text-main)" }}>Settings</h1>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Restaurant configuration & AI preferences</p>
          </div>
        </div>
        <button onClick={save}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
          style={{ background: "var(--accent)", color: "#0c0a08" }}>
          <Save size={13} /> Save All
        </button>
      </div>

      {/* Restaurant Info */}
      <Section icon={Store} title="Restaurant Information">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Field label="Restaurant Name">
            <Input value={info.name} onChange={e => setI("name", e.target.value)} />
          </Field>
          <Field label="Cuisine Type">
            <Input value={info.cuisine} onChange={e => setI("cuisine", e.target.value)} />
          </Field>
          <Field label="Phone Number">
            <Input value={info.phone} onChange={e => setI("phone", e.target.value)} type="tel" />
          </Field>
          <Field label="Email">
            <Input value={info.email} onChange={e => setI("email", e.target.value)} type="email" />
          </Field>
          <Field label="Address" >
            <Input value={info.address} onChange={e => setI("address", e.target.value)} />
          </Field>
          <Field label="Website">
            <Input value={info.website} onChange={e => setI("website", e.target.value)} />
          </Field>
          <Field label="Seating Capacity">
            <Input value={info.capacity} onChange={e => setI("capacity", e.target.value)} type="number" />
          </Field>
        </div>
      </Section>

      {/* Business Hours */}
      <Section icon={Clock} title="Business Hours" accent="#60a5fa">
        <div className="space-y-2">
          {Object.entries(hours).map(([day, h]) => (
            <div key={day} className="flex items-center gap-3 flex-wrap">
              <span className="text-xs font-semibold w-8" style={{ color: "var(--text-muted)" }}>{day}</span>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={!h.closed} onChange={e => setHr(day, "closed", !e.target.checked)}
                  className="w-3 h-3 accent-amber-400" />
                <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>Open</span>
              </label>
              {!h.closed ? (
                <>
                  <select value={h.open} onChange={e => setHr(day, "open", e.target.value)}
                    className="px-2 py-1 rounded-lg text-xs border outline-none"
                    style={{ background: "#0c0a08", borderColor: "#3d3530", color: "var(--text-main)" }}>
                    {["10:00","10:30","11:00","11:30","12:00"].map(t => <option key={t}>{t}</option>)}
                  </select>
                  <span className="text-[9px]" style={{ color: "var(--text-dim)" }}>to</span>
                  <select value={h.close} onChange={e => setHr(day, "close", e.target.value)}
                    className="px-2 py-1 rounded-lg text-xs border outline-none"
                    style={{ background: "#0c0a08", borderColor: "#3d3530", color: "var(--text-main)" }}>
                    {["20:00","21:00","22:00","22:30","23:00","23:30"].map(t => <option key={t}>{t}</option>)}
                  </select>
                </>
              ) : (
                <span className="text-[10px] px-2 py-0.5 rounded" style={{ background: "rgba(239,68,68,0.08)", color: "#f87171" }}>Closed</span>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* AI Configuration */}
      <Section icon={Mic2} title="AI Voice Configuration" accent="#a78bfa">
        <Field label="AI Voice Character">
          <select value={ai.voice} onChange={e => setAI("voice", e.target.value)}
            className="w-full px-3 py-2 rounded-lg text-sm border outline-none"
            style={{ background: "#0c0a08", borderColor: "#3d3530", color: "var(--text-main)" }}>
            {VOICES.map(v => <option key={v.id} value={v.id}>{v.label}</option>)}
          </select>
        </Field>
        <Field label="AI Greeting Message">
          <Textarea value={ai.greeting} onChange={e => setAI("greeting", e.target.value)} rows={3} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label={`Confidence Threshold: ${ai.confidence}%`}>
            <input type="range" min={50} max={99} value={ai.confidence}
              onChange={e => setAI("confidence", Number(e.target.value))}
              className="w-full mt-1 accent-amber-400" />
          </Field>
          <Field label={`Max Queue Length: ${ai.maxQueueLen}`}>
            <input type="range" min={1} max={20} value={ai.maxQueueLen}
              onChange={e => setAI("maxQueueLen", Number(e.target.value))}
              className="w-full mt-1 accent-amber-400" />
          </Field>
        </div>
        <div className="space-y-2.5">
          <Toggle value={ai.escalate}    onChange={() => setAI("escalate",    !ai.escalate)}    label="Escalate to human when confidence < threshold" />
          <Toggle value={ai.orderConfirm} onChange={() => setAI("orderConfirm",!ai.orderConfirm)} label="Read back order before confirming" />
          <Toggle value={ai.recordCalls} onChange={() => setAI("recordCalls", !ai.recordCalls)} label="Record calls (for QA & model improvement)" />
        </div>
      </Section>

      {/* Notifications */}
      <Section icon={Bell} title="Notifications" accent="#4ade80">
        <div className="space-y-3">
          {[
            { key: "newOrder",       label: "New phone order received"    },
            { key: "newReservation", label: "New reservation booked"      },
            { key: "missedCall",     label: "Missed call alert"           },
            { key: "lowStock",       label: "Menu item availability alert"},
            { key: "dailySummary",   label: "Daily performance summary"   },
            { key: "emailDigest",    label: "Weekly email digest"         },
          ].map(n => (
            <Toggle key={n.key} value={notifs[n.key]} onChange={() => setN(n.key, !notifs[n.key])} label={n.label} />
          ))}
        </div>
      </Section>

      {/* Integrations */}
      <Section icon={Globe} title="Integrations" accent="#60a5fa">
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Field label="Order Webhook URL">
              <Input value={integrations.webhookUrl} onChange={e => setInt("webhookUrl", e.target.value)} />
            </Field>
            <Field label="Twilio Account SID">
              <Input value={integrations.twilioSid} readOnly
                style={{ cursor: "not-allowed", opacity: 0.6, background: "rgba(255,255,255,0.02)", borderColor: "#3d3530", color: "var(--text-main)" }} />
            </Field>
          </div>
          <Toggle value={integrations.posEnabled}    onChange={() => setInt("posEnabled",    !integrations.posEnabled)}    label="POS system sync (Toast / Square)" />
          <Toggle value={integrations.onlineEnabled} onChange={() => setInt("onlineEnabled", !integrations.onlineEnabled)} label="Online order platform (DoorDash / Uber Eats)" />
        </div>
      </Section>

      <SaveBanner saved={saved} />
    </main>
  );
}
