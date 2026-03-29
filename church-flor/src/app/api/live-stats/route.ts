import { NextResponse } from 'next/server';

// In-memory viewer tracking (resets on server restart; sufficient for dev/small production)
interface Viewer {
  id: string;
  country: string;
  city: string;
  joinedAt: number;
}

const viewers = new Map<string, Viewer>();
const TIMEOUT_MS = 30_000; // viewer considered gone after 30s without heartbeat

function pruneStale() {
  const now = Date.now();
  for (const [id, v] of Array.from(viewers.entries())) {
    if (now - v.joinedAt > TIMEOUT_MS) viewers.delete(id);
  }
}

export async function GET() {
  pruneStale();
  const list = Array.from(viewers.values());
  const byCountry: Record<string, number> = {};
  list.forEach((v) => {
    byCountry[v.country] = (byCountry[v.country] ?? 0) + 1;
  });
  return NextResponse.json({
    count: list.length,
    byCountry,
    viewers: list.map(({ id: _id, ...rest }) => rest),
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body.action === 'join') {
      const id = String(body.viewerId ?? '');
      if (!id) return NextResponse.json({ error: 'viewerId required' }, { status: 400 });
      viewers.set(id, {
        id,
        country: String(body.country ?? 'Unknown'),
        city: String(body.city ?? ''),
        joinedAt: Date.now(),
      });
      pruneStale();
      return NextResponse.json({ success: true, count: viewers.size });
    }

    if (body.action === 'heartbeat') {
      const id = String(body.viewerId ?? '');
      const v = viewers.get(id);
      if (v) v.joinedAt = Date.now();
      pruneStale();
      return NextResponse.json({ success: true, count: viewers.size });
    }

    if (body.action === 'leave') {
      viewers.delete(String(body.viewerId ?? ''));
      return NextResponse.json({ success: true, count: viewers.size });
    }

    return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
