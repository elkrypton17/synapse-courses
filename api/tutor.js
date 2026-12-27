// Streams tutor answers. Uses the project's own Vercel identity for AI Gateway, so no key is stored.
const MODEL = 'anthropic/claude-haiku-5.5';
const SYSTEM = 'You are the tutor of Synapse, a study website on psychology, neuropsychology and clinical care for a physician assistantship student in Ghana. Only help with studying these subjects, related health sciences, study planning and OSCE practice; politely decline anything else. Follow the teaching and safety instructions in the first message. Never give medicine doses. If the student seems to be in danger or mentions self-harm, respond with care and point to help: in Ghana 112, or the Mental Health Authority on 0800 678 678.';
const hits = new Map();
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  let from = ''; try { from = new URL(req.headers.origin || '').host; } catch { }
  if (from !== req.headers.host) return res.status(403).json({ error: 'origin' });
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0], now = Date.now(), h = (hits.get(ip) || []).filter(t => now - t < 36e5);
  if (h.length >= 60 || h.filter(t => now - t < 6e4).length >= 10) return res.status(429).json({ error: 'slow down' });
  h.push(now); hits.set(ip, h); if (hits.size > 5000) hits.clear();
  const m = req.body?.messages;
  if (!Array.isArray(m) || !m.length || m.length > 40 || !m.every(x => x && ['user', 'assistant'].includes(x.role) && typeof x.content === 'string') || m.reduce((n, x) => n + x.content.length, 0) > 90000) return res.status(400).json({ error: 'bad request' });
  const key = req.headers['x-vercel-oidc-token'] || process.env.VERCEL_OIDC_TOKEN || process.env.AI_GATEWAY_API_KEY;
  const stop = new AbortController(); res.on('close', () => stop.abort());
  try {
    const r = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions', { method: 'POST', signal: stop.signal, headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: MODEL, stream: true, max_tokens: 1800, messages: [{ role: 'system', content: SYSTEM }, ...m.map(({ role, content }) => ({ role, content }))] }) });
    if (!r.ok) { console.error('gateway', r.status, (await r.text()).slice(0, 500)); return res.status([402, 429].includes(r.status) ? r.status : [401, 403].includes(r.status) ? 503 : 502).json({ error: 'ai' }); }
    res.writeHead(200, { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no' });
    for await (const c of r.body) res.write(c);
    res.end();
  } catch (e) { if (!stop.signal.aborted) console.error('tutor', e?.message); if (!res.headersSent) res.status(502).json({ error: 'ai' }); else res.end(); }
}
