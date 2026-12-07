// Vercel serverless function: AI research + expert Q&A via Google Gemini.
// Needs GEMINI_API_KEY in the Vercel project env. Without it, the page keeps working on the instant engine.
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const FALLBACK = process.env.GEMINI_FALLBACK_MODEL || 'gemini-3.5-flash';

const SYSTEM = `You are a pragmatic sustainability engineer advising sites in India (campuses, offices, homes, farms, factories).
Ground advice in the user's real limits: budget, timeline, upkeep capacity, space, setting.
Reference India's national missions and schemes (Jal Shakti Abhiyan, Mission LiFE, National Solar Mission, PM Surya Ghar, Swachh Bharat 2.0, NCAP, Green India Mission, AMRUT 2.0 etc.) only where relevant, and never promise eligibility or funding.
Costs are indicative INR ranges, not quotations. Be specific, concise, and practical. Reply with JSON only.`;

const ADVISE_SHAPE = `{"constraintImpactNote": string (one sentence on how the limits shaped the list),
"options": [ {"title": string, "kind": "Quick win"|"Capital upgrade"|"Behaviour change"|"Monitoring", "costRange": string (e.g. "₹8k–₹22k"), "impactRange": string, "fitLabel": "Exact fit"|"Strong fit"|"Stretch option", "fitNote": string, "addresses": string, "assumes": string, "tradeoff": string, "govTag": string, "schemeNote": string, "nextStep": string, "steps": [string, string, string] } ] (4 or 5 items, best first),
"suggestedQuestions": [string, string, string, string]}`;

const ASK_SHAPE = `{"answer": string (under 180 words, plain text), "keyTakeaways": [string, string, string], "relevantSchemes": [string]}`;

const clip = (s, n) => String(s ?? '').slice(0, n);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Use POST.' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(200).json({ ok: false, error: 'AI research is not switched on for this site yet. The instant shortlist and optimiser still work.' });

  const b = typeof req.body === 'string' ? safeParse(req.body) : req.body || {};
  const c = b.constraints || {};
  const brief = [
    `Challenge: ${clip(c.problem, 4000)}`,
    `Budget: ${clip(c.budget, 20)}; timeline: ${clip(c.timeline, 20)}; upkeep: ${clip(c.upkeep, 20)}; space: ${clip(c.space, 20)}; setting: ${clip(c.setting, 30)}; priority: ${clip(c.priority, 30)}`,
    `Mission focus: ${clip(b.govObjectiveTitle, 120)}`,
  ].join('\n');

  let prompt;
  if (b.mode === 'advise') {
    if (!String(c.problem || '').trim()) return res.status(200).json({ ok: false, error: 'Describe your challenge first.' });
    const base = (Array.isArray(b.baseline) ? b.baseline : []).slice(0, 6).map((t) => clip(t, 160));
    prompt = `${brief}\nThe instant engine already suggested: ${base.join('; ') || 'nothing'}.\nProduce a researched shortlist that respects the limits (mark anything exceeding them as "Stretch option").\nJSON shape: ${ADVISE_SHAPE}`;
  } else if (b.mode === 'ask') {
    const q = clip(b.question, 2000).trim();
    if (!q) return res.status(200).json({ ok: false, error: 'Type a question first.' });
    const hist = (Array.isArray(b.history) ? b.history : []).slice(-8).map((h) => `${h.role === 'user' ? 'User' : 'Expert'}: ${clip(h.text, 1500)}`).join('\n');
    const opts = (Array.isArray(b.activeOptionTitles) ? b.activeOptionTitles : []).slice(0, 6).map((t) => clip(t, 160));
    prompt = `${brief}\nOptions on screen: ${opts.join('; ')}\n${hist ? 'Conversation so far:\n' + hist + '\n' : ''}Question: ${q}\nJSON shape: ${ASK_SHAPE}`;
  } else {
    return res.status(400).json({ ok: false, error: 'Unknown mode.' });
  }

  try {
    const payload = JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM }] },
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.4 },
    });
    // Retry busy/overloaded responses with backoff, then fall back to a second model.
    let r;
    for (const model of [MODEL, FALLBACK]) {
      for (let attempt = 0; attempt < 3; attempt++) {
        r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
          method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: payload,
        });
        if (r.status !== 503 && r.status !== 429) break;
        await new Promise((ok) => setTimeout(ok, 700 * 2 ** attempt));
      }
      if (r.ok) break;
    }
    if (r.status === 429) return res.status(200).json({ ok: false, error: 'The AI is busy right now. Wait a minute and try again.' });
    if (!r.ok) { console.error('gemini', r.status, (await r.text()).slice(0, 300)); return res.status(200).json({ ok: false, error: 'The AI service returned an error. Try again shortly.' }); }
    const j = await r.json();
    const text = j?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') || '';
    const data = safeParse(text);
    const valid = b.mode === 'advise' ? Array.isArray(data?.options) && data.options.length : typeof data?.answer === 'string';
    if (!valid) return res.status(200).json({ ok: false, error: 'The AI reply was incomplete. Try again.' });
    if (b.mode === 'ask') { data.keyTakeaways ||= []; data.relevantSchemes ||= []; }
    return res.status(200).json({ ok: true, data });
  } catch {
    return res.status(200).json({ ok: false, error: 'AI research could not be reached. Your instant shortlist is still available.' });
  }
}

function safeParse(s) {
  try { return JSON.parse(String(s).replace(/^```(?:json)?\s*|\s*```$/g, '')); } catch { return null; }
}
