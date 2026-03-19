"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Phone, Scissors, CalendarDays,
  Users, BarChart2, Settings, User, Wifi, WifiOff, Star,
} from "lucide-react";
import { useLiveSessions } from "../lib/hooks/useLiveSessions.js";

const NAV = [
  { label: "Overview",      href: "/dashboard",               icon: LayoutDashboard },
  { label: "Live Calls",    href: "/dashboard/live",          icon: Phone },
  { label: "Appointments",  href: "/dashboard/appointments",  icon: CalendarDays },
  { label: "Stylists",      href: "/dashboard/stylists",      icon: Users },
  { label: "Services",      href: "/dashboard/services",      icon: Scissors },
  { label: "Clients",       href: "/dashboard/clients",       icon: User },
  { label: "Loyalty",       href: "/dashboard/loyalty",       icon: Star },
  { label: "Analytics",     href: "/dashboard/analytics",     icon: BarChart2 },
  { label: "Settings",      href: "/dashboard/settings",      icon: Settings },
];

export default function Sidebar() {
  const path = usePathname();
  const { active, handoffs, status: sessStatus } = useLiveSessions({ intervalMs: 5000 });
  const liveCount  = active.length;
  const handoffCount = handoffs.length;
  const aiOnline   = sessStatus === "live" || sessStatus === "connecting";

  return (
    <aside
      className="h-screen flex flex-col shrink-0 w-32 border-r border-stone-800/60"
      style={{ background: "var(--bg-sidebar)" }}
    >
      {/* Brand */}
      <div className="flex items-center gap-1.5 px-2 py-2.5 border-b border-stone-800/60">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: "var(--accent)" }}
        >
          <Scissors size={14} className="text-stone-900" />
        </div>
        <div className="min-w-0">
          <div className="text-[11px] font-bold leading-none truncate" style={{ color: "var(--text-main)" }}>
            Barbershop AI
          </div>
          <div className="text-[7px] mt-0.5 uppercase tracking-wide" style={{ color: "var(--accent)" }}>
            Studio Console
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-1 py-2 space-y-0.5 overflow-y-auto">
        {NAV.map(({ label, href, icon: Icon }) => {
          const isActive = path === href || (href !== "/dashboard" && path.startsWith(href));
          // Dynamic badges
          const liveBadge =
            href === "/dashboard/live"    ? (liveCount > 0 ? liveCount : null) :
            href === "/dashboard/kitchen" ? (handoffCount > 0 ? handoffCount : null) :
            null;
          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-1.5 px-1.5 py-1.5 rounded-lg text-[9px] font-medium transition-all group"
              style={{
                background:   isActive ? "rgba(34,211,238,0.14)" : "transparent",
                color:        isActive ? "var(--accent)"          : "var(--text-muted)",
                borderLeft:   isActive ? "2px solid var(--accent)" : "2px solid transparent",
              }}
            >
              <Icon size={12} className="shrink-0" />
              <span className="flex-1 truncate">{label}</span>
              {liveBadge != null && (
                <span
                  className="text-[8px] font-bold px-1 py-0.5 rounded-full leading-none"
                  style={{ background: "var(--accent)", color: "#0c0a08" }}
                >
                  {liveBadge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Status footer */}
      <div className="px-2 py-2.5 border-t border-stone-800/60 space-y-1.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-[9px]"
            style={{ color: aiOnline ? "var(--accent-green)" : "var(--accent-red)" }}>
            {aiOnline ? <Wifi size={10} /> : <WifiOff size={10} />}
            <span>{aiOnline ? "AI Online" : "AI Offline"}</span>
          </div>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: aiOnline ? "var(--accent-green)" : "var(--accent-red)" }} />
        </div>
        <div className="text-[8px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
          Modern Cut Studio<br />
          Open until 21:00
        </div>
      </div>
    </aside>
  );
}
