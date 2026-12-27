// Hosted version: gives the page the same three helpers it has inside Claude (tutor, voice, dictation).
{
const sample = async (input, o = {}) => {
  const messages = typeof input === 'string' ? [{ role: 'user', content: input }] : input;
  const r = await fetch('/api/tutor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages }), signal: o.signal });
  if (!r.ok) throw { code: r.status === 429 || r.status === 402 ? 'rate_limited' : r.status === 503 ? 'off' : 'error' };
  const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', text = '', truncated = false;
  for (;;) {
    const { value, done } = await rd.read(); if (done) break; buf += dec.decode(value, { stream: true }); const rows = buf.split('\n'); buf = rows.pop();
    for (const row of rows) { if (!row.startsWith('data: ') || row.includes('[DONE]')) continue; let c; try { c = JSON.parse(row.slice(6)); } catch { continue; } if (c.error) throw { code: 'error', text }; const x = c.choices?.[0], d = x?.delta?.content || ''; if (x?.finish_reason === 'length') truncated = true; if (d) { text += d; o.onText?.({ text, delta: d }); } }
  }
  if (!text) throw { code: 'error' }; return { text, truncated };
};
sample.json = async (input, o) => { const { text } = await sample(input, o); const m = text.match(/\[[\s\S]*\]|\{[\s\S]*\}/); if (!m) throw { code: 'error' }; return JSON.parse(m[0]); };

const synth = window.speechSynthesis; let tts = null;
if (synth && window.SpeechSynthesisUtterance) {
  let cb = () => { }, q = [], cur = null, run = 0; const voices = () => synth.getVoices().filter(v => /^en/i.test(v.lang));
  const next = () => { if (!q.length) { cur = null; cb({ state: 'idle', reason: 'completed' }); return; } const me = run, it = q.shift(), u = cur = new SpeechSynthesisUtterance(it.text); u.rate = it.rate || 1; const v = voices().find(v => v.name === it.voice) || voices().find(v => /^en-GB/i.test(v.lang)) || voices()[0]; if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB'; u.onend = u.onerror = () => { if (me === run) { it.done?.(); next(); } }; cb({ state: 'speaking' }); synth.speak(u); };
  // long lines are cut into sentences because some browsers stop after about fifteen seconds
  const split = (l, o = {}) => (typeof l === 'string' ? [{ text: l }] : l).flatMap(x => (x.text.match(/[^.!?]+[.!?]*["”)]*\s*/g) || [x.text]).map(text => ({ ...o, ...x, text })));
  const stop = () => { run++; q.forEach(x => x.done?.()); q = []; const was = cur; cur = null; synth.cancel(); if (was) cb({ state: 'idle', reason: 'viewer_stopped' }); };
  const add = (l, o) => new Promise(done => { const it = split(l, o); if (!it.length) return done(); it.at(-1).done = done; q.push(...it); if (!cur) next(); });
  tts = { speak: (l, o) => { stop(); return add(l, o); }, add, stop, onState: f => { cb = f; } };
  const fill = () => { const s = document.getElementById('vname'), vs = voices(); if (!s || !vs.length) return; let keep = ''; try { keep = JSON.parse(localStorage.getItem('synapse-voice') || '{}').name || ''; } catch { } s.replaceChildren(new Option('Default voice', ''), ...vs.slice(0, 25).map(v => new Option(v.name.replace(/^(Microsoft|Google) /, '').replace(/ Online.*$/, ''), v.name))); s.value = keep; if (s.selectedIndex < 0) s.value = ''; };
  synth.addEventListener?.('voiceschanged', fill); fill(); addEventListener('pagehide', stop);
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let dict = null;
if (SR) {
  let p = () => { }, f = () => { }, s = () => { }, r = null;
  dict = { onPartial: x => { p = x; }, onFinal: x => { f = x; }, onState: x => { s = x; },
    start: () => new Promise((ok, no) => { r = new SR(); r.lang = 'en-GB'; r.interimResults = true; r.continuous = false; let live = ''; r.onstart = () => { s({ state: 'listening' }); ok(); }; r.onresult = e => { live = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) f({ text: t }); else live += t; } if (live) p({ text: live }); }; r.onerror = e => { no({ code: e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'not_granted' : 'error' }); }; r.onend = () => { if (live) f({ text: live }); s({ state: 'idle' }); }; r.start(); }),
    stop: async () => { r?.stop(); } };
}
window.claude = { use: async n => ({ sample, tts, dictation: dict })[n] ?? null };
}
