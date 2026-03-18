/**
 * app/api/calls/[id]/turn/route.js
 *
 * POST /api/calls/:callSid/turn
 *
 * Twilio Gather action endpoint — called once for every speech input from
 * the caller. Receives the transcribed text (SpeechResult), runs it through
 * the state machine, updates the session + cart, and returns the next TwiML
 * response.
 *
 * Twilio POST parameters used:
 *   SpeechResult   - transcribed text (may be empty on timeout)
 *   Confidence     - Twilio ASR confidence 0.0→1.0 (informational)
 *   CallSid        - must match params.id
 *
 * Return shapes:
 *   Normal turn     → TwiML <Gather> with next prompt
 *   Terminal/handoff→ TwiML <Say> + <Hangup>
 *   Order submitted → TwiML <Say> confirmation + <Hangup>
 */

import { NextResponse } from "next/server";
import {
  getSession,
  updateSession,
  closeSession,
} from "../../../../../lib/sessionStore.js";
import {
  processTurn,
  STATE,
  isTerminalState,
} from "../../../../../lib/stateMachine.js";
import {
  applyPatch,
  confirmOrder,
  persistDraftOrder,
} from "../../../../../lib/cartBuilder.js";
import {
  twimlResponse,
  validateTwilioSignature,
} from "../../../../../lib/twilioHelpers.js";

export const dynamic = "force-dynamic";

export async function POST(request, { params }) {
  const callSid   = params.id;
  const baseUrl   = process.env.NEXT_PUBLIC_BASE_URL ?? "";
  const gatherUrl = `${baseUrl}/api/calls/${callSid}/turn`;

  try {
    // ── Parse Twilio form body ─────────────────────────────────────────────
    const formData  = await request.formData();
    const body      = Object.fromEntries(formData.entries());
    const utterance = (body.SpeechResult ?? "").trim();

    // ── Validate Twilio signature ─────────────────────────────────────────
    if (process.env.TWILIO_AUTH_TOKEN) {
      const sig        = request.headers.get("x-twilio-signature") ?? "";
      const webhookUrl = `${baseUrl}/api/calls/${callSid}/turn`;
      if (!validateTwilioSignature(webhookUrl, body, sig, process.env.TWILIO_AUTH_TOKEN)) {
        console.warn(`[turn:${callSid}] Invalid Twilio signature`);
        return new NextResponse("Forbidden", { status: 403 });
      }
    }

    // ── Load session ───────────────────────────────────────────────────────
    const session = getSession(callSid);
    if (!session) {
      // Session missing (expired or unknown call) — hang up gracefully
      const xml = twimlResponse(
        "I'm sorry, your session has expired. Please call back to place a new order.",
        null,
        { hangup: true }
      );
      return new NextResponse(xml, { status: 200, headers: xmlHeader() });
    }

    // ── Handle silence (empty SpeechResult from Twilio timeout) ──────────
    if (!utterance) {
      const reprompt = session.lastReply ?? "Sorry, I didn't hear anything. Could you say that again?";
      const xml = twimlResponse(reprompt, gatherUrl);
      return new NextResponse(xml, { status: 200, headers: xmlHeader() });
    }

    console.log(`[turn:${callSid}] state=${session.state} utterance="${utterance}"`);

    // ── Run state machine ──────────────────────────────────────────────────
    const result = await processTurn(session, session.cart, utterance);

    // ── Apply cart patch ───────────────────────────────────────────────────
    let updatedCart = applyPatch(session.cart, result.cartPatch ?? null);

    // ── Handle order submission ────────────────────────────────────────────
    let finalReply  = result.reply;
    let nextState   = result.nextState;

    if (nextState === STATE.SUBMIT_ORDER) {
      try {
        const orderNumber  = generateOrderCode();
        const confirmedCart = await confirmOrder(updatedCart, orderNumber);
        updatedCart = confirmedCart;
        nextState   = STATE.COMPLETION;

        const waitMins = updatedCart.fulfillment === "delivery" ? 35 : 20;
        finalReply =
          `Your order is confirmed! Your order number is ${orderNumber}. ` +
          `Estimated ${updatedCart.fulfillment === "delivery" ? "delivery" : "pickup"} ` +
          `time is about ${waitMins} minutes. ` +
          `Your total is $${updatedCart.total?.toFixed(2) ?? "0.00"}. ` +
          `Thank you for calling Flavorous. Have a great day!`;

        console.log(`[turn:${callSid}] Order confirmed: ${orderNumber}`);
      } catch (orderErr) {
        console.error(`[turn:${callSid}] Order submission failed:`, orderErr);
        finalReply = "I'm sorry, there was a problem placing your order. Please hold while I transfer you to our team.";
        nextState  = STATE.HANDOFF;
      }
    }

    // ── Persist draft order (fire-and-forget, non-blocking) ───────────────
    if (!["completed", "handoff"].includes(nextState)) {
      persistDraftOrder(updatedCart).catch(err =>
        console.warn(`[turn:${callSid}] Draft persistence failed (non-fatal):`, err.message)
      );
    }

    // ── Merge session updates ──────────────────────────────────────────────
    const newSlots = { ...(session.slots ?? {}), ...(result.slotsUpdate ?? {}) };
    updateSession(callSid, {
      state:            nextState,
      slots:            newSlots,
      repeatCount:      newSlots.repeatCount ?? 0,
      cart:             updatedCart,
      lastReply:        finalReply,
      turnCount:        (session.turnCount ?? 0) + 1,
      escalationReason: result.escalationReason ?? session.escalationReason,
      status:           result.escalate ? "handoff"
                        : nextState === STATE.COMPLETION ? "completed"
                        : "active",
    });

    // ── Close session if terminal ─────────────────────────────────────────
    if (result.escalate || isTerminalState(nextState)) {
      closeSession(callSid, result.escalate ? "handoff" : "completed");
    }

    // ── Build TwiML ────────────────────────────────────────────────────────
    const shouldHangup =
      nextState === STATE.COMPLETION ||
      (result.escalate && nextState === STATE.HANDOFF);

    const xml = twimlResponse(finalReply, shouldHangup ? null : gatherUrl, {
      hangup: shouldHangup,
    });

    return new NextResponse(xml, { status: 200, headers: xmlHeader() });

  } catch (err) {
    console.error(`[turn:${callSid}] Unhandled error:`, err);

    const fallback = twimlResponse(
      "I'm very sorry, something went wrong. Let me transfer you to our team.",
      null,
      { hangup: false }
    );
    return new NextResponse(fallback, { status: 200, headers: xmlHeader() });
  }
}

// ── Helpers ────────────────────────────────────────────────────────────────────

function xmlHeader() {
  return { "Content-Type": "text/xml; charset=utf-8" };
}

/**
 * Generate a short human-readable order code.
 * Format: 6 alphanumeric chars, no ambiguous chars (0/O, 1/I/l).
 * Example: "RX4K7Q"
 */
function generateOrderCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}
