import { NextRequest, NextResponse } from 'next/server';

const BASE_URL = process.env.MTN_MOMO_BASE_URL ?? 'https://sandbox.momoapi.mtn.com';
const ENVIRONMENT = process.env.MTN_MOMO_ENVIRONMENT ?? 'sandbox';
const SUBSCRIPTION_KEY = process.env.MTN_MOMO_SUBSCRIPTION_KEY ?? '';
const API_USER_ID = process.env.MTN_MOMO_API_USER_ID ?? '';
const API_KEY = process.env.MTN_MOMO_API_KEY ?? '';

/**
 * Fetch a short-lived access token from the MTN MoMo Collections API.
 * Credentials: Basic base64(apiUserId:apiKey)
 * Subscription key goes in the Ocp-Apim-Subscription-Key header.
 */
async function getMoMoToken(): Promise<string> {
  const credentials = Buffer.from(`${API_USER_ID}:${API_KEY}`).toString('base64');
  const res = await fetch(`${BASE_URL}/collection/token/`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credentials}`,
      'Ocp-Apim-Subscription-Key': SUBSCRIPTION_KEY,
    },
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`MoMo token error ${res.status}: ${body}`);
  }

  const json = await res.json();
  return json.access_token as string;
}

export async function POST(req: NextRequest) {
  // Ensure API credentials are configured
  if (!SUBSCRIPTION_KEY || !API_USER_ID || !API_KEY) {
    return NextResponse.json(
      { error: 'MTN MoMo API credentials are not configured on this server.' },
      { status: 503 }
    );
  }

  let body: { phone?: unknown; amount?: unknown; currency?: unknown; fund?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const { phone, amount, currency, fund } = body;

  // Validate phone: digits only, 7–15 characters (MSISDN without leading +)
  if (typeof phone !== 'string' || !/^\d{7,15}$/.test(phone)) {
    return NextResponse.json(
      { error: 'Invalid phone number. Provide digits only, e.g. 233241234567.' },
      { status: 400 }
    );
  }

  const numericAmount = parseFloat(String(amount ?? ''));
  if (isNaN(numericAmount) || numericAmount <= 0) {
    return NextResponse.json({ error: 'Amount must be a positive number.' }, { status: 400 });
  }

  if (typeof currency !== 'string' || !/^[A-Z]{3}$/.test(currency)) {
    return NextResponse.json({ error: 'Invalid currency code (e.g. GHS, UGX).' }, { status: 400 });
  }

  const fundLabel = typeof fund === 'string' ? fund.slice(0, 80) : 'General Fund';

  try {
    const accessToken = await getMoMoToken();
    const referenceId = crypto.randomUUID();

    const momoRes = await fetch(`${BASE_URL}/collection/v1_0/requesttopay`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'X-Reference-Id': referenceId,
        'X-Target-Environment': ENVIRONMENT,
        'Ocp-Apim-Subscription-Key': SUBSCRIPTION_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: numericAmount.toFixed(2),
        currency,
        externalId: `FLOR-${Date.now()}`,
        payer: {
          partyIdType: 'MSISDN',
          partyId: phone,
        },
        payerMessage: `Fulfilling Word Int'l Church Offering — ${fundLabel}`,
        payeeNote: `Donation: ${fundLabel}`,
      }),
    });

    // MTN returns 202 Accepted on success; no body
    if (momoRes.status !== 202) {
      const text = await momoRes.text();
      throw new Error(`MoMo API returned ${momoRes.status}: ${text}`);
    }

    return NextResponse.json({ referenceId });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    console.error('[MoMo Initiate]', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
