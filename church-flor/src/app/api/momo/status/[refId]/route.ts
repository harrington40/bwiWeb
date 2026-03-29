import { NextRequest, NextResponse } from 'next/server';

const BASE_URL = process.env.MTN_MOMO_BASE_URL ?? 'https://sandbox.momoapi.mtn.com';
const ENVIRONMENT = process.env.MTN_MOMO_ENVIRONMENT ?? 'sandbox';
const SUBSCRIPTION_KEY = process.env.MTN_MOMO_SUBSCRIPTION_KEY ?? '';
const API_USER_ID = process.env.MTN_MOMO_API_USER_ID ?? '';
const API_KEY = process.env.MTN_MOMO_API_KEY ?? '';

async function getMoMoToken(): Promise<string> {
  const credentials = Buffer.from(`${API_USER_ID}:${API_KEY}`).toString('base64');
  const res = await fetch(`${BASE_URL}/collection/token/`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credentials}`,
      'Ocp-Apim-Subscription-Key': SUBSCRIPTION_KEY,
    },
  });
  if (!res.ok) throw new Error(`Token error ${res.status}`);
  const json = await res.json();
  return json.access_token as string;
}

// GET /api/momo/status/[refId]
export async function GET(
  _req: NextRequest,
  { params }: { params: { refId: string } }
) {
  const { refId } = params;

  // Validate UUID format to prevent injection
  if (!refId || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(refId)) {
    return NextResponse.json({ error: 'Invalid reference ID format.' }, { status: 400 });
  }

  if (!SUBSCRIPTION_KEY || !API_USER_ID || !API_KEY) {
    return NextResponse.json({ error: 'MTN MoMo is not configured.' }, { status: 503 });
  }

  try {
    const accessToken = await getMoMoToken();
    const res = await fetch(`${BASE_URL}/collection/v1_0/requesttopay/${refId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'X-Target-Environment': ENVIRONMENT,
        'Ocp-Apim-Subscription-Key': SUBSCRIPTION_KEY,
      },
    });

    if (!res.ok) {
      throw new Error(`MoMo status check returned ${res.status}`);
    }

    const data = await res.json();

    // Expose only what the frontend needs: status + optional transaction ID
    return NextResponse.json({
      status: data.status as 'PENDING' | 'SUCCESSFUL' | 'FAILED',
      financialTransactionId: data.financialTransactionId ?? null,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Status check failed';
    console.error('[MoMo Status]', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
