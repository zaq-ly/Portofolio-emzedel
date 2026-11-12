/* global process */

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  res.setHeader('Cache-Control', 'no-store');
  const isHead = req.method === 'HEAD';
  const reply = (code, payload) => (isHead ? res.status(code).end() : res.status(code).json(payload));

  const url = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const key = (process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '').trim();

  if (!url || !key) {
    return reply(503, { ok: false, error: 'Missing Supabase configuration' });
  }

  try {
    const resp = await fetch(`${url}/rest/v1/projects?select=id&limit=1`, {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: 'count=exact',
        'Cache-Control': 'no-cache',
      },
      signal: AbortSignal.timeout(7500),
    });

    if (!resp.ok) {
      await resp.text().catch(() => '');
      return reply(503, { ok: false, status: resp.status });
    }

    const data = await resp.json();
    if (!Array.isArray(data)) {
      return reply(503, { ok: false, error: 'Unexpected database response' });
    }

    return reply(200, { ok: true });
  } catch (err) {
    return reply(503, { ok: false, error: err?.message || 'Supabase unreachable' });
  }
}
