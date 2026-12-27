// Streams tutor answers through Netlify AI Gateway. Netlify supplies the credentials, so no key is stored here.
import Anthropic from '@anthropic-ai/sdk';
const MODEL = 'claude-haiku-5-5';
const SYSTEM = 'You are the tutor of Synapse, a study website on psychology, neuropsychology and clinical care for a physician assistantship student in Ghana. Only help with studying these subjects, related health sciences, study planning and OSCE practice; politely decline anything else. Follow the teaching and safety instructions in the first message. Never give medicine doses. If the student seems to be in danger or mentions self-harm, respond with care and point to help: in Ghana 112, or the Mental Health Authority on 0800 678 678.';
const hits = new Map();
const fail = (status, error) => Response.json({ error }, { status });
export default async (req, context) => {
  let from = ''; try { from = new URL(req.headers.get('origin') || '').host; } catch { }
  if (from !== new URL(req.url).host) return fail(403, 'origin');
  const now = Date.now(), h = (hits.get(context.ip) || []).filter(t => now - t < 36e5);
  if (h.length >= 60) return fail(429, 'slow down');
  h.push(now); hits.set(context.ip, h); if (hits.size > 5000) hits.clear();
  const m = (await req.json().catch(() => null))?.messages;
  if (!Array.isArray(m) || !m.length || m.length > 40 || !m.every(x => x && ['user', 'assistant'].includes(x.role) && typeof x.content === 'string' && x.content.trim()) || m.reduce((n, x) => n + x.content.length, 0) > 90000) return fail(400, 'bad request');
  if (!Netlify.env.get('ANTHROPIC_BASE_URL')) { console.error('AI Gateway is not active'); return fail(503, 'ai'); }
  let stream;
  try { stream = await new Anthropic().messages.create({ model: MODEL, max_tokens: 1800, stream: true, system: SYSTEM, messages: m.map(({ role, content }) => ({ role, content })) }, { signal: req.signal }); }
  catch (e) { console.error('gateway', e?.status, String(e?.message).slice(0, 400)); return fail([402, 429].includes(e?.status) ? 429 : [401, 403].includes(e?.status) ? 503 : 502, 'ai'); }
  const enc = new TextEncoder(), row = o => enc.encode('data: ' + JSON.stringify(o) + '\n\n');
  return new Response(new ReadableStream({
    async start(c) {
      try { for await (const e of stream) { if (e.type === 'content_block_delta' && e.delta.type === 'text_delta') c.enqueue(row({ choices: [{ delta: { content: e.delta.text } }] })); else if (e.type === 'message_delta') c.enqueue(row({ choices: [{ delta: {}, finish_reason: e.delta.stop_reason === 'max_tokens' ? 'length' : 'stop' }] })); } }
      catch (e) { console.error('stream', String(e?.message).slice(0, 300)); try { c.enqueue(row({ error: 'ai' })); } catch { } }
      try { c.close(); } catch { }
    },
    cancel() { stream.controller?.abort(); }
  }), { headers: { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store' } });
};
export const config = { path: '/api/tutor', method: 'POST', rateLimit: { windowLimit: 12, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
