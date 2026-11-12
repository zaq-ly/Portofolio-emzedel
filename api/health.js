/* global process */

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  res.setHeader('Cache-Control', 'no-store');

  const url = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const key = (process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '').trim();

  if (!url || !key) {
    return res.status(503).json({ ok: false, error: 'Missing Supabase configuration' });
  }

  try {
    const resp = await fetch(`${url}/rest/v1/projects?select=id&limit=1`, {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!resp.ok) {
      return res.status(503).json({ ok: false, status: resp.status });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(503).json({ ok: false, error: err?.message || 'Supabase unreachable' });
  }
}
