/**
 * app/api/calls/inbound/route.js
 *
 * Twilio inbound call webhook — entry point for every phone call.
 *
 * Twilio configuration:
 *   Set your phone number's "A Call Comes In" webhook to:
 *     POST https://<ngrok-url>/api/calls/inbound
 *
 * Flow:
 *   1. Validate Twilio signature (when TWILIO_AUTH_TOKEN is set)
 *   2. Create a new CallSession in the in-memory store
 *   3. Run the state machine's GREETING turn to get the welcome message
 *   4. Return TwiML: <Say> greeting + <Gather> listening for the caller's intent
 */

import { NextResponse } from "next/server";
import { createSession, updateSession } from "../../../../lib/sessionStore.js";
import { processTurn }                  from "../../../../lib/stateMachine.js";
import { twimlResponse, validateTwilioSignature } from "../../../../lib/twilioHelpers.js";

export const dynamic = "force-dynamic"; // never cache webhook responses

export async function POST(request) {
  try {
    // ── Parse Twilio POST body (application/x-www-form-urlencoded) ──────────
    const formData = await request.formData();
    const params   = Object.fromEntries(formData.entries());

    const callSid = params.CallSid;
    const from    = params.From;
    const to      = params.To;

    if (!callSid) {
      return new NextResponse("Missing CallSid", { status: 400 });
    }

    // ── Validate Twilio signature ────────────────────────────────────────────
    if (process.env.TWILIO_AUTH_TOKEN) {
      const sig      = request.headers.get("x-twilio-signature") ?? "";
      const baseUrl  = process.env.NEXT_PUBLIC_BASE_URL ?? "";
      const webhookUrl = `${baseUrl}/api/calls/inbound`;

      if (!validateTwilioSignature(webhookUrl, params, sig, process.env.TWILIO_AUTH_TOKEN)) {
        console.warn("[inbound] Invalid Twilio signature — rejected");
        return new NextResponse("Forbidden", { status: 403 });
      }
    }

    // ── Create session ───────────────────────────────────────────────────────
    const session = createSession(callSid, from, to);

    // ── Run greeting turn ────────────────────────────────────────────────────
    // processTurn with empty utterance on GREETING state returns the welcome message
    const result = await processTurn(session, session.cart, "");

    // Update session with post-greeting state
    updateSession(callSid, {
      state:      result.nextState,
      slots:      { ...session.slots, ...(result.slotsUpdate ?? {}) },
      lastReply:  result.reply,
      turnCount:  1,
    });

    // ── Build TwiML ──────────────────────────────────────────────────────────
    const baseUrl    = process.env.NEXT_PUBLIC_BASE_URL ?? "";
    const gatherUrl  = `${baseUrl}/api/calls/${callSid}/turn`;
    const xml        = twimlResponse(result.reply, gatherUrl);

    console.log(`[inbound] New call ${callSid} from ${from} → state=${result.nextState}`);

    return new NextResponse(xml, {
      status:  200,
      headers: { "Content-Type": "text/xml; charset=utf-8" },
    });

  } catch (err) {
    console.error("[inbound] Error:", err);

    // Always return TwiML — never let Twilio see a 500 bare error
    const fallback = twimlResponse(
      "I'm sorry, we're experiencing a technical issue. Please call back shortly.",
      null,
      { hangup: true }
    );
    return new NextResponse(fallback, {
      status:  200,
      headers: { "Content-Type": "text/xml; charset=utf-8" },
    });
  }
}
