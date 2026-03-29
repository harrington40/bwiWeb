import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const SETTINGS_PATH = path.join(process.cwd(), 'data', 'settings.json');

const DEFAULTS = {
  fundraising: {
    enabled: false,
    title: 'Building Fund 2026',
    goal: 50000,
    raised: 18750,
    description:
      'Help us renovate and expand our sanctuary to accommodate our growing congregation.',
    endDate: '2026-12-31',
  },
  announcements: [] as Announcement[],
};

interface Announcement {
  id: string;
  title: string;
  body: string;
  style: 'info' | 'warning' | 'success' | 'urgent';
  enabled: boolean;
  createdAt: string;
}

function readSettings() {
  if (!fs.existsSync(SETTINGS_PATH)) {
    fs.mkdirSync(path.dirname(SETTINGS_PATH), { recursive: true });
    fs.writeFileSync(SETTINGS_PATH, JSON.stringify(DEFAULTS, null, 2));
    return DEFAULTS;
  }
  return JSON.parse(fs.readFileSync(SETTINGS_PATH, 'utf-8'));
}

export async function GET() {
  try {
    return NextResponse.json(readSettings());
  } catch {
    return NextResponse.json({ error: 'Failed to read settings' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Handle announcement actions separately
    if (body.action === 'addAnnouncement') {
      const db = readSettings();
      const ann: Announcement = {
        id: Date.now().toString(),
        title: String(body.title ?? '').trim(),
        body: String(body.body ?? '').trim(),
        style: body.style ?? 'info',
        enabled: true,
        createdAt: new Date().toISOString(),
      };
      if (!ann.title) return new Response(JSON.stringify({ error: 'Title required' }), { status: 400 });
      db.announcements = db.announcements ?? [];
      db.announcements.unshift(ann);
      fs.writeFileSync(SETTINGS_PATH, JSON.stringify(db, null, 2));
      return NextResponse.json({ success: true, announcement: ann });
    }

    if (body.action === 'toggleAnnouncement') {
      const db = readSettings();
      const idx = (db.announcements ?? []).findIndex((a: Announcement) => a.id === body.id);
      if (idx !== -1) db.announcements[idx].enabled = !db.announcements[idx].enabled;
      fs.writeFileSync(SETTINGS_PATH, JSON.stringify(db, null, 2));
      return NextResponse.json({ success: true });
    }

    if (body.action === 'deleteAnnouncement') {
      const db = readSettings();
      db.announcements = (db.announcements ?? []).filter((a: Announcement) => a.id !== body.id);
      fs.writeFileSync(SETTINGS_PATH, JSON.stringify(db, null, 2));
      return NextResponse.json({ success: true });
    }

    // Default: save full settings object
    const safe = {
      fundraising: body.fundraising ?? DEFAULTS.fundraising,
      announcements: body.announcements ?? [],
    };
    fs.writeFileSync(SETTINGS_PATH, JSON.stringify(safe, null, 2));
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to save settings' }, { status: 500 });
  }
}
