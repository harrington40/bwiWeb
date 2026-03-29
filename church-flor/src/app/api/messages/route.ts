import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const MSG_PATH = path.join(process.cwd(), 'data', 'messages.json');

// ─── Rate limiter (in-memory, resets on server restart) ─────────────────────
const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_MAX       = 3;              // max submissions per window per IP
const rateMap = new Map<string, { count: number; windowStart: number }>();

function isRateLimited(ip: string): boolean {
  const now  = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    rateMap.set(ip, { count: 1, windowStart: now });
    return false;
  }
  if (entry.count >= RATE_MAX) return true;
  entry.count += 1;
  return false;
}

// ─── Spam keywords ───────────────────────────────────────────────────────────
const SPAM_PATTERNS = [
  /\bcasino\b/i, /\bviagra\b/i, /\bcialis\b/i, /\blottery\b/i,
  /\bfree\s*money\b/i, /\bcrypto\s*invest/i, /\bbitcoin\b/i,
  /\bclick\s*here\b/i, /\bseo\b/i, /\bbacklink/i,
  /\bmake\s*money\s*fast\b/i, /\bearning\s*opportunity\b/i,
];

function isSpam(text: string): boolean {
  return SPAM_PATTERNS.some((p) => p.test(text));
}

// ─── Strip HTML tags to prevent XSS storage ─────────────────────────────────
function sanitize(str: string): string {
  return str.replace(/<[^>]*>/g, '').slice(0, 5000);
}

function read() {
  if (!fs.existsSync(MSG_PATH)) return { messages: [] };
  return JSON.parse(fs.readFileSync(MSG_PATH, 'utf-8'));
}
function write(data: object) {
  fs.writeFileSync(MSG_PATH, JSON.stringify(data, null, 2));
}

export async function GET() {
  try {
    return NextResponse.json(read());
  } catch {
    return NextResponse.json({ error: 'Failed to read messages' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body.action === 'save') {
      // ── Rate limit ──────────────────────────────────────────────────────
      const ip =
        request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
        request.headers.get('x-real-ip') ||
        'unknown';
      if (isRateLimited(ip)) {
        return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
      }

      // ── Honeypot / timing checks ─────────────────────────────────────────
      // If honeypot was somehow bypassed or bot submitted too fast, silently drop
      if (String(body._hp ?? '').trim().length > 0) {
        return NextResponse.json({ success: true }); // silent drop
      }
      const timeSinceLoad = Number(body._t ?? 9999);
      if (timeSinceLoad < 2000) {
        return NextResponse.json({ success: true }); // silent drop
      }

      // ── Input length limits ───────────────────────────────────────────────
      const name    = sanitize(String(body.name    ?? '').trim()).slice(0, 100);
      const email   = sanitize(String(body.email   ?? '').trim()).slice(0, 200);
      const subject = sanitize(String(body.subject ?? 'General Enquiry').trim()).slice(0, 200);
      const message = sanitize(String(body.message ?? '').trim()).slice(0, 5000);

      // ── Basic server-side validation ──────────────────────────────────────
      if (!name || !email || !message) {
        return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
      }

      // ── Spam detection ────────────────────────────────────────────────────
      const flagged = isSpam(name) || isSpam(subject) || isSpam(message);

      const db = read();
      const msg = {
        id: Date.now().toString(),
        name,
        email,
        subject,
        message,
        flagged,
        read: false,
        createdAt: new Date().toISOString(),
      };
      db.messages.unshift(msg);
      write(db);
      return NextResponse.json({ success: true });
    }

    if (body.action === 'markRead') {
      const db = read();
      const idx = db.messages.findIndex((m: { id: string }) => m.id === body.id);
      if (idx !== -1) db.messages[idx].read = true;
      write(db);
      return NextResponse.json({ success: true });
    }

    if (body.action === 'delete') {
      const db = read();
      db.messages = db.messages.filter((m: { id: string }) => m.id !== body.id);
      write(db);
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
