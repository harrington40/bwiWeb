/**
 * app/api/sessions/active/route.js
 *
 * GET  /api/sessions/active
 *   Returns all currently active/recent call sessions for the live dashboard.
 *
 * DELETE /api/sessions/active?callSid=<sid>
 *   Force-closes a session (staff action via dashboard).
 *
 * Response shape per session (safe — no raw phone numbers in prod):
 * {
 *   callSid, state, status, turnCount, startedAt, lastActivity,
 *   escalationReason, cart: { subtotal, total, items[], fulfillment }
 * }
 */

import { NextResponse }      from "next/server";
import { listActiveSessions, closeSession }  from "../../../../lib/sessionStore.js";

export const dynamic = "force-dynamic"; // always fresh for dashboard polling

export async function GET() {
  try {
    const sessions = listActiveSessions();

    const safe = sessions.map(sanitizeSession);

    return NextResponse.json(
      { sessions: safe, total: safe.length, ts: new Date().toISOString() },
      { status: 200 }
    );

  } catch (err) {
    console.error("[sessions/active] GET error:", err);
    return NextResponse.json({ error: "Failed to fetch sessions" }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const callSid = searchParams.get("callSid");

    if (!callSid) {
      return NextResponse.json({ error: "callSid required" }, { status: 400 });
    }

    closeSession(callSid, "handoff");

    return NextResponse.json({ ok: true, callSid });

  } catch (err) {
    console.error("[sessions/active] DELETE error:", err);
    return NextResponse.json({ error: "Failed to close session" }, { status: 500 });
  }
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function sanitizeSession(session) {
  const cart = session.cart ?? {};
  return {
    callSid:          session.callSid,
    state:            session.state,
    status:           session.status,
    turnCount:        session.turnCount ?? 0,
    escalationReason: session.escalationReason ?? null,
    startedAt:        session.startedAt,
    lastActivity:     session.lastActivity,
    closedAt:         session.closedAt ?? null,
    // Expose limited cart info — full cart kept server-side
    cart: {
      fulfillment: cart.fulfillment,
      itemCount:   (cart.items ?? []).length,
      subtotal:    cart.subtotal ?? 0,
      total:       cart.total ?? 0,
      items:       (cart.items ?? []).map(i => ({
        name:     i.name,
        qty:      i.qty,
        lineTotal: i.lineTotal,
      })),
    },
    // Mask caller identity — show last 4 digits only
    callerMask: maskPhone(session.from),
  };
}

function maskPhone(phone) {
  if (!phone || phone === "unknown") return "unknown";
  const digits = phone.replace(/\D/g, "");
  return `***-***-${digits.slice(-4)}`;
}
