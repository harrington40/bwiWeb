import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const USERS_PATH = path.join(process.cwd(), 'data', 'users.json');

function read() {
  if (!fs.existsSync(USERS_PATH)) return { users: [] };
  return JSON.parse(fs.readFileSync(USERS_PATH, 'utf-8'));
}
function write(data: object) {
  fs.writeFileSync(USERS_PATH, JSON.stringify(data, null, 2));
}

export async function GET() {
  try {
    return NextResponse.json(read());
  } catch {
    return NextResponse.json({ error: 'Failed to read users' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const db = read();

    if (body.action === 'create') {
      // Admin creating a new user
      const newUser = {
        id: Date.now().toString(),
        name: String(body.name ?? '').trim(),
        email: String(body.email ?? '').toLowerCase().trim(),
        role: body.role ?? 'member',
        status: 'approved',
        createdAt: new Date().toISOString(),
        createdBy: 'admin',
      };
      if (!newUser.name || !newUser.email) {
        return NextResponse.json({ error: 'Name and email required' }, { status: 400 });
      }
      db.users.push(newUser);
      write(db);
      return NextResponse.json({ success: true, user: newUser });
    }

    if (body.action === 'approve') {
      const idx = db.users.findIndex((u: { id: string }) => u.id === body.id);
      if (idx === -1) return NextResponse.json({ error: 'User not found' }, { status: 404 });
      db.users[idx].status = 'approved';
      write(db);
      return NextResponse.json({ success: true });
    }

    if (body.action === 'reject') {
      const idx = db.users.findIndex((u: { id: string }) => u.id === body.id);
      if (idx === -1) return NextResponse.json({ error: 'User not found' }, { status: 404 });
      db.users[idx].status = 'rejected';
      write(db);
      return NextResponse.json({ success: true });
    }

    if (body.action === 'delete') {
      db.users = db.users.filter((u: { id: string }) => u.id !== body.id);
      write(db);
      return NextResponse.json({ success: true });
    }

    if (body.action === 'register') {
      // Self-registration — creates a pending user
      const email = String(body.email ?? '').toLowerCase().trim();
      const existing = db.users.find((u: { email: string }) => u.email === email);
      if (existing) {
        return NextResponse.json({ error: 'An account with that email already exists.' }, { status: 409 });
      }
      const newUser = {
        id: Date.now().toString(),
        name: String(body.name ?? '').trim(),
        email,
        role: 'member',
        status: 'pending',
        createdAt: new Date().toISOString(),
        createdBy: 'self',
      };
      db.users.push(newUser);
      write(db);
      return NextResponse.json({ success: true, user: newUser });
    }

    if (body.action === 'login') {
      const email = String(body.email ?? '').toLowerCase().trim();
      const user = db.users.find(
        (u: { email: string; status: string }) => u.email === email && u.status === 'approved'
      );
      if (!user) return NextResponse.json({ error: 'Account not found or not yet approved.' }, { status: 401 });
      return NextResponse.json({ success: true, user });
    }

    return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
