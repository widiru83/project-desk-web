// Cloudflare Pages Function: /api/license/scalev-webhook
// Required Cloudflare Pages Environment Variables (Encrypted Secrets):
// - SCALEV_WEBHOOK_SECRET: Signing secret from Scalev Settings -> Developers -> Webhooks
// - PRO_PRIVATE_JWK: JSON string of private-key.jwk (ECDSA P-256)
// - RESEND_API_KEY (optional): Resend.com API key (Free 3,000 emails/month) to email the key automatically
// - MAIL_FROM (optional): e.g. "Widiru Studio <support@widirustudio.com>"

function toBase64Url(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function verifyScalevHmac(rawBody, signatureHeader, secret) {
  if (!secret) return true; // Allow if secret not configured yet during local/staging test
  if (!signatureHeader) return false;
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(rawBody));
  const expectedB64 = btoa(String.fromCharCode(...new Uint8Array(mac)));
  const expectedHex = Array.from(new Uint8Array(mac))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return signatureHeader === expectedB64 || signatureHeader === expectedHex;
}

async function signProLicense(privateJwkStr, buyerEmail, orderId) {
  const privJwk = JSON.parse(privateJwkStr);
  const key = await crypto.subtle.importKey(
    'jwk',
    privJwk,
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign']
  );
  const payloadObj = {
    ed: 'pro',
    to: buyerEmail,
    note: `Scalev Order ${orderId}`,
    iat: new Date().toISOString().slice(0, 10),
    id: crypto.randomUUID().slice(0, 8).toUpperCase(),
  };
  const payloadB64 = toBase64Url(new TextEncoder().encode(JSON.stringify(payloadObj)));
  const sigBuf = await crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    key,
    new TextEncoder().encode(payloadB64)
  );
  const sigB64 = toBase64Url(new Uint8Array(sigBuf));
  return `PDPRO-1.${payloadB64}.${sigB64}`;
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const rawBody = await request.text();
  const sig = request.headers.get('X-Scalev-Hmac-Sha256') || '';

  if (!(await verifyScalevHmac(rawBody, sig, env.SCALEV_WEBHOOK_SECRET))) {
    return Response.json({ error: 'Invalid Scalev webhook signature' }, { status: 401 });
  }

  const event = JSON.parse(rawBody || '{}');
  const data = event.data || event;
  const paymentStatus = String(data.payment_status || data.status || '').toLowerCase();

  if (paymentStatus !== 'paid' && paymentStatus !== 'completed' && paymentStatus !== 'settled') {
    return Response.json({ ok: true, ignored: true, paymentStatus });
  }

  if (!env.PRO_PRIVATE_JWK) {
    return Response.json({ error: 'Missing PRO_PRIVATE_JWK secret in Cloudflare Pages' }, { status: 500 });
  }

  const buyerEmail = data.customer_email || data.destination_address?.email || data.email || 'customer@widirustudio.com';
  const orderId = data.order_id || data.id || 'SCALEV';
  const licenseKey = await signProLicense(env.PRO_PRIVATE_JWK, buyerEmail, orderId);

  if (env.RESEND_API_KEY && buyerEmail.includes('@')) {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.MAIL_FROM || 'Widiru Studio <support@widirustudio.com>',
        to: [buyerEmail],
        subject: 'License Key Project Desk Pro Anda (Widiru Studio)',
        html:
          `<p>Terima kasih telah membeli <strong>Project Desk Pro</strong>!</p>` +
          `<p>Berikut License Key Pro Anda (simpan baik-baik):</p>` +
          `<pre style="padding:12px;background:#0f172a;color:#38bdf8;border-radius:8px;">${licenseKey}</pre>` +
          `<p>Cara aktivasi: buka <a href="https://project.widirustudio.com/">https://project.widirustudio.com/</a>, klik Upgrade / Masukkan License Key Pro, lalu tempel kode di atas.</p>`,
      }),
    });
  }

  return Response.json({ ok: true, orderId, buyerEmail, licenseKey });
}
