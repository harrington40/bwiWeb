import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DON_PATH = path.join(process.cwd(), 'data', 'donations.json');

function read() {
  if (!fs.existsSync(DON_PATH)) return { donations: [] };
  return JSON.parse(fs.readFileSync(DON_PATH, 'utf-8'));
}
function write(data: object) {
  fs.writeFileSync(DON_PATH, JSON.stringify(data, null, 2));
}

export async function GET() {
  try {
    return NextResponse.json(read());
  } catch {
    return NextResponse.json({ error: 'Failed to read donations' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const db = read();
    const record = {
      id: Date.now().toString(),
      amount: Number(body.amount ?? 0),
      currency: String(body.currency ?? 'GHS'),
      currencySymbol: String(body.currencySymbol ?? '₵'),
      fund: String(body.fund ?? 'General Fund'),
      frequency: String(body.frequency ?? 'One-time'),
      phone: String(body.phone ?? '').replace(/\D/g, '').slice(-9),
      status: 'initiated',
      createdAt: new Date().toISOString(),
    };
    db.donations.unshift(record);
    write(db);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
