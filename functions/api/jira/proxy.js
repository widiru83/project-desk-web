export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': 'https://project.widirustudio.com',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

export async function onRequestPost(context) {
  const { request } = context;
  const body = await request.json().catch(() => null);
  if (!body || typeof body.targetUrl !== 'string') {
    return Response.json({ error: 'Missing targetUrl' }, { status: 400 });
  }

  let target;
  try {
    target = new URL(body.targetUrl);
  } catch {
    return Response.json({ error: 'Invalid targetUrl' }, { status: 400 });
  }

  if (
    target.protocol !== 'https:' ||
    !/^[a-zA-Z0-9-]+\.atlassian\.net$/.test(target.hostname) ||
    !target.pathname.startsWith('/rest/api/')
  ) {
    return Response.json(
      { error: 'Only https://*.atlassian.net/rest/api/* is permitted' },
      { status: 403 }
    );
  }

  const authHeader = request.headers.get('Authorization') || body.authorization || '';
  if (!authHeader) {
    return Response.json({ error: 'Missing Authorization header' }, { status: 401 });
  }

  const upstream = await fetch(target.toString(), {
    method: 'GET',
    headers: {
      Authorization: authHeader,
      Accept: 'application/json',
    },
  });

  const text = await upstream.text();
  return new Response(text, {
    status: upstream.status,
    headers: {
      'Content-Type': upstream.headers.get('Content-Type') || 'application/json',
    },
  });
}
