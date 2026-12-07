(() => {
  const E = window.ECO;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const transition = (fn) => (!reduced && document.startViewTransition ? document.startViewTransition(fn) : fn());
  const setFill = (el) => el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min)) * 100 + '%');

  /* ---------- Top bar ---------- */
  const bar = $('#bar');
  const onScroll = () => bar.classList.toggle('solid', scrollY > innerHeight * 0.75);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Hero: constraint envelope ---------- */
  const hero = $('.hero'), amb = $('#ambition'), plan = $('#regime-plan');
  let regimeIdx = -1;
  function renderRegime() {
    const v = +amb.value;
    hero.style.setProperty('--t', (v / 100).toFixed(3));
    setFill(amb);
    const i = E.regimes.findIndex((r) => v <= r.max);
    if (i === regimeIdx) return;
    const r = E.regimes[i], first = regimeIdx === -1;
    regimeIdx = i;
    const apply = () => {
      $('#regime-name').textContent = r.label.replace(/ regime$/, '');
      $('#regime-budget').textContent = r.budget;
      $('#regime-rec').textContent = r.recommended;
      $('#regime-risk').textContent = r.risk + ' ' + r.tradeoff;
      $('#m-eff').textContent = r.efficiency + '%';
      $('#m-depth').textContent = r.depth + '%';
      $('#m-eff-bar').style.width = r.efficiency + '%';
      $('#m-depth-bar').style.width = r.depth + '%';
      plan.classList.remove('swap');
    };
    if (first || reduced) return apply();
    plan.classList.add('swap');
    setTimeout(apply, 180);
  }
  amb.addEventListener('input', renderRegime);
  renderRegime();

  /* ---------- Principles ---------- */
  $('#principles').innerHTML = E.principles.map((p) => `<div class="principle"><span class="metric">${esc(p.metric)}</span><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p></div>`).join('');

  /* ---------- Missions ---------- */
  const tabs = $('#mission-tabs'), detail = $('#mission-detail');
  const sector = (code) => code.split('·').pop().trim().toLowerCase().replace(/^\w/, (c) => c.toUpperCase());
  tabs.innerHTML = E.missions.map((m, i) => `<button class="mission-tab" role="tab" id="tab-${m.id}" aria-controls="mission-detail" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-id="${m.id}"><strong>${esc(m.title)}</strong><small>${esc(m.ministry)}</small><span class="sector">${esc(sector(m.code))}</span></button>`).join('');
  function showMission(id, focus) {
    const m = E.missions.find((x) => x.id === id);
    tabs.querySelectorAll('.mission-tab').forEach((t) => { const on = t.dataset.id === id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
    detail.setAttribute('aria-labelledby', 'tab-' + id);
    detail.innerHTML = `
      <div class="m-meta">${m.sdgLinks.map((s) => `<span class="chip sky">${esc(s)}</span>`).join('')}<span>${esc(m.ministry)}</span></div>
      <h3>${esc(m.title)}</h3>
      <p class="m-target"><b>Target</b>${esc(m.target)}</p>
      <p class="m-summary">${esc(m.summary)}</p>
      <div class="m-schemes">${m.linkedSchemes.map((s) => `<span>${esc(s)}</span>`).join('')}</div>
      <div class="m-foot"><button class="btn" type="button" data-plan="${m.id}">Plan for this mission</button><p>Loads a sample challenge and filters the assistant to this mission.</p></div>`;
    detail.classList.remove('enter'); void detail.offsetWidth; detail.classList.add('enter');
  }
  tabs.addEventListener('click', (e) => { const t = e.target.closest('.mission-tab'); if (t) showMission(t.dataset.id); });
  tabs.addEventListener('keydown', (e) => {
    const list = [...tabs.children], i = list.indexOf(document.activeElement);
    if (i < 0) return;
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (step) { e.preventDefault(); showMission(list[(i + step + list.length) % list.length].dataset.id, true); }
  });
  detail.addEventListener('click', (e) => {
    const b = e.target.closest('[data-plan]'); if (!b) return;
    const m = E.missions.find((x) => x.id === b.dataset.plan);
    Object.assign(state, { problem: m.samplePrompt, govObjective: m.id, domainOverride: m.domainHint || 'auto' });
    syncForm(); update();
    if (window.lenis) window.lenis.scrollTo('#assistant', { offset: -70, duration: 1.4 }); else $('#assistant').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  });
  showMission(E.missions[0].id);

  $('#sdgs').innerHTML = E.sdgs.map((s) => `<figure class="sdg"><img src="/assets/sdg-${s.imageKey}.jpg" alt="" loading="lazy"><figcaption class="sdg-body"><div class="sdg-num">${s.number}<small>SDG</small></div><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p></figcaption></figure>`).join('');

  /* ---------- Recommendation engine (ported from the original) ---------- */
  const BUD = { 'under-25k': 0, '25k-1l': 1, '1l-plus': 2 }, TIM = { weeks: 0, months: 1, 'year-plus': 2 }, UPK = { minimal: 0, moderate: 1, dedicated: 2 }, SPC = { none: 0, limited: 1, ample: 2 };
  function detectDomain(text, override) {
    if (override !== 'auto') return override;
    const n = text.toLowerCase(); let best = 'water', top = 0;
    for (const d of E.domains) { let s = 0; for (const k of d.keywords) if (n.includes(k)) s += k.includes(' ') ? 2 : 1; if (s > top) { top = s; best = d.id; } }
    return best;
  }
  const domainLabel = (id) => E.domains.find((d) => d.id === id)?.label ?? 'Environmental systems';
  function score(item, c, dom) {
    const p = c.problem.toLowerCase(); let s = 0;
    if (item.domain === dom) s += 46; else if (c.govObjective !== 'any' && item.govObjectives.includes(c.govObjective)) s += 24;
    for (const k of item.keywords) if (p.includes(k)) s += 6;
    const b = BUD[c.budget], bd = BUD[item.budgetTier] - b; s += bd === 0 ? 36 : bd < 0 ? (b === 2 ? 4 : 14) : -bd * 34;
    const td = TIM[item.timelineTier] - TIM[c.timeline]; s += td === 0 ? 22 : td < 0 ? 10 : -td * 24;
    const ud = UPK[item.upkeepTier] - UPK[c.upkeep]; s += ud === 0 ? 20 : ud < 0 ? 10 : -ud * 24;
    let sd = 0;
    if (c.space !== 'any') { sd = SPC[item.spaceNeeded] - SPC[c.space]; s += sd === 0 ? 18 : sd < 0 ? 6 : -sd * 28; }
    if (item.settings.includes(c.setting)) { s += 18; if (item.settings.length <= 2) s += 14; } else s -= 22;
    if (item.priorities.includes(c.priority)) s += 16;
    if (c.govObjective !== 'any') s += item.govObjectives.includes(c.govObjective) ? 28 : -10;
    const stretches = []; if (bd > 0) stretches.push('budget'); if (td > 0) stretches.push('timeline'); if (ud > 0) stretches.push('upkeep'); if (sd > 0) stretches.push('space');
    return { item, score: s, bd, stretches };
  }
  function recommend(c) {
    const dom = detectDomain(c.problem, c.domainOverride);
    const ranked = E.catalog.filter((x) => x.settings.includes(c.setting) && (x.domain === dom || (c.govObjective !== 'any' && x.govObjectives.includes(c.govObjective))))
      .map((x) => score(x, c, dom)).sort((a, b) => b.score - a.score);
    const picks = ranked.filter((r) => !r.stretches.length).slice(0, 4);
    const ids = new Set(picks.map((r) => r.item.id));
    const rest = ranked.filter((r) => !ids.has(r.item.id));
    const stretch = rest.find((r) => r.bd === 0) ?? rest[0];
    if (stretch) picks.push(stretch);
    const options = picks.map((r) => {
      const exact = !r.stretches.length && r.bd === 0 && (c.govObjective === 'any' || r.item.govObjectives.includes(c.govObjective));
      return {
        ...r.item,
        fitLabel: r.stretches.length ? 'Stretch option' : exact ? 'Exact fit' : 'Strong fit',
        score: r.score,
        fitNote: r.stretches.length ? `Stretches your ${r.stretches.join(' & ')}` : exact ? 'Matches your exact budget, timeline & upkeep' : 'Fits comfortably inside your limits',
      };
    });
    const f = { 'under-25k': 'Under ₹25k', '25k-1l': '₹25k–₹1L', '1l-plus': '₹1L+' }[c.budget];
    const p = { weeks: 'Few weeks', months: 'Few months', 'year-plus': 'A year+' }[c.timeline];
    const m = { minimal: 'Minimal upkeep', moderate: 'Moderate upkeep', dedicated: 'Dedicated owner' }[c.upkeep];
    return { dom, options, summary: `${f}, ${p.toLowerCase()}, ${m.toLowerCase()}. Domain: ${domainLabel(dom)}.` };
  }

  /* ---------- Assistant form ---------- */
  const state = { problem: E.presets[0].text, domainOverride: 'auto', budget: 'under-25k', timeline: 'weeks', upkeep: 'minimal', space: 'any', setting: 'campus', priority: 'balanced', govObjective: 'any' };
  const FIELDS = [
    ['domainOverride', 'Problem domain', () => [['auto', 'Auto-detect'], ...E.domains.map((d) => [d.id, d.label])], 'full'],
    ['budget', 'Budget', () => [['under-25k', 'Under ₹25k'], ['25k-1l', '₹25k–₹1L'], ['1l-plus', '₹1L+']]],
    ['timeline', 'Timeline', () => [['weeks', 'Few weeks'], ['months', 'Few months'], ['year-plus', 'A year+']]],
    ['upkeep', 'Upkeep capacity', () => [['minimal', 'Minimal'], ['moderate', 'Moderate'], ['dedicated', 'Dedicated owner']]],
    ['space', 'Available space', () => [['any', 'Not specified'], ['none', 'No new space'], ['limited', 'Limited space'], ['ample', 'Ample space']]],
    ['setting', 'Setting', () => [['campus', 'Campus'], ['urban-office', 'Urban office'], ['residential', 'Residential'], ['rural', 'Rural / farm'], ['industrial', 'Industrial']]],
    ['priority', 'Decision priority', () => [['balanced', 'Balanced'], ['fast-payback', 'Fastest payback'], ['max-impact', 'Maximum impact'], ['low-upkeep', 'Lowest upkeep'], ['policy-grant', 'Policy & grants']]],
    ['govObjective', 'National eco mission', () => [['any', 'Any national mission'], ...E.missions.map((m) => [m.id, m.title])], 'full'],
  ];
  $('#fields').innerHTML = FIELDS.map(([k, label, opts, cls]) => `<div class="field ${cls || ''}"><label for="f-${k}">${label}</label><select id="f-${k}" data-k="${k}">${opts().map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}</select></div>`).join('');
  $('#presets').innerHTML = E.presets.map((p, i) => `<button type="button" class="preset" data-i="${i}" aria-pressed="false">${esc(p.label)}</button>`).join('');
  const problemEl = $('#problem');

  function syncForm() {
    problemEl.value = state.problem;
    for (const [k] of FIELDS) $('#f-' + k).value = state[k];
    document.querySelectorAll('.preset').forEach((b) => b.setAttribute('aria-pressed', E.presets[b.dataset.i].text === state.problem));
  }
  let ai = null; // { key, data }
  const thread = []; // { key, question, data }
  const keyOf = () => JSON.stringify(state);
  let lastIds = [];

  function renderOptions() {
    const base = recommend(state);
    const autoOpt = $('#f-domainOverride option[value=auto]');
    autoOpt.textContent = `Auto-detect: ${domainLabel(base.dom)}`;
    const useAi = ai && ai.key === keyOf();
    const opts = useAi ? ai.data.options : base.options;
    $('#summary').textContent = base.summary;
    const tag = $('#source-tag');
    tag.textContent = useAi ? 'AI research' : 'Live recommendations';
    tag.classList.toggle('ai', !!useAi);
    const note = $('#impact-note');
    note.hidden = !(useAi && ai.data.constraintImpactNote);
    if (useAi) note.textContent = ai.data.constraintImpactNote || '';
    const list = $('#options');
    if (!state.problem.trim()) { list.innerHTML = '<li class="empty">Describe your challenge to see a shortlist.</li>'; lastIds = []; return; }
    const prev = new Set(lastIds);
    list.innerHTML = opts.map((o, i) => {
      const id = o.id || 'ai-' + i;
      const stretch = /stretch/i.test(o.fitLabel || '');
      return `<li class="option${prev.size && !prev.has(id) ? ' new' : ''}" style="view-transition-name:opt-${esc(id).replace(/[^\w-]/g, '')}">
        <div class="opt-top"><span>${i + 1} of ${opts.length} · ${esc(cap(o.kind))}</span><span class="fit${stretch ? ' stretch' : ''}">${esc(cap(o.fitLabel || 'AI suggestion'))}</span></div>
        <h4>${esc(o.title)}</h4>
        <div class="figures"><span class="cost">${esc(o.costRange)}</span><span class="impact">${esc(o.impactRange)}</span></div>
        ${o.fitNote ? `<p class="fitnote">${esc(o.fitNote)}</p>` : ''}
        <dl><dt>Addresses</dt><dd>${esc(o.addresses)}</dd><dt>Assumes</dt><dd>${esc(o.assumes)}</dd><dt>Trade-off</dt><dd>${esc(o.tradeoff)}</dd><dt>First action</dt><dd>${esc(o.nextStep)}</dd></dl>
        ${o.govTag || o.schemeNote ? `<details><summary>${esc(o.govTag || 'Scheme context')}</summary><p>${esc(o.schemeNote)}</p></details>` : ''}
        ${o.steps?.length ? `<details ${i === 0 ? 'open' : ''}><summary>Implementation steps</summary><ol>${o.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></details>` : ''}
      </li>`;
    }).join('');
    lastIds = opts.map((o, i) => o.id || 'ai-' + i);
  }
  const cap = (s) => { s = String(s || '').toLowerCase(); return s.charAt(0).toUpperCase() + s.slice(1); };

  function renderThread() {
    const k = keyOf();
    const items = thread.filter((t) => t.key === k);
    $('#thread').innerHTML = items.map((t) => `<div class="qa"><p class="q">${esc(t.question)}</p><p class="a">${esc(t.data.answer)}</p>
      ${t.data.keyTakeaways?.length ? `<ul>${t.data.keyTakeaways.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      ${t.data.relevantSchemes?.length ? `<p class="schemes">Scheme context: ${t.data.relevantSchemes.map(esc).join(', ')}</p>` : ''}</div>`).join('');
    const qs = (ai && ai.key === k && ai.data.suggestedQuestions?.length) ? ai.data.suggestedQuestions : ['Which national schemes could apply to this plan?', 'How can I measure savings before investing?', 'Give me a step-by-step implementation plan with costs and upkeep.', 'Compare these options, including payback assumptions and risks.'];
    $('#suggest').innerHTML = qs.map((q) => `<button type="button">${esc(q)}</button>`).join('');
  }

  let syncShortlist = () => {}; // set by the optimiser below
  function update() { transition(renderOptions); renderThread(); showError(''); syncShortlist(); }
  let typing;
  problemEl.addEventListener('input', () => { state.problem = problemEl.value; syncPresetsOnly(); clearTimeout(typing); typing = setTimeout(update, 220); });
  const syncPresetsOnly = () => document.querySelectorAll('.preset').forEach((b) => b.setAttribute('aria-pressed', E.presets[b.dataset.i].text === state.problem));
  $('#fields').addEventListener('change', (e) => { const k = e.target.dataset.k; if (k) { state[k] = e.target.value; update(); } });
  $('#presets').addEventListener('click', (e) => { const b = e.target.closest('.preset'); if (!b) return; state.problem = E.presets[b.dataset.i].text; syncForm(); update(); });

  /* ---------- AI calls ---------- */
  const govTitle = () => E.missions.find((m) => m.id === state.govObjective)?.title ?? 'Any India national eco mission';
  function showError(msg) { const el = $('#error'); el.hidden = !msg; el.textContent = msg; }
  async function callAI(body) {
    const r = await fetch('/api/ai', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => null);
    if (!j) throw new Error('bad');
    return j;
  }
  function busy(btn, on) { btn.disabled = on; btn.classList.toggle('loading', on); }

  const adviseBtn = $('#ai-advise');
  adviseBtn.addEventListener('click', async () => {
    if (!state.problem.trim()) return showError('Describe your challenge first, then research it with AI.');
    const k = keyOf();
    busy(adviseBtn, true); adviseBtn.querySelector('.btn-label').textContent = 'Researching your challenge';
    showError('');
    try {
      const j = await callAI({ mode: 'advise', constraints: state, govObjectiveTitle: govTitle(), baseline: recommend(state).options.map((o) => o.title) });
      if (keyOf() !== k) return;
      if (!j.ok) return showError(j.error);
      ai = { key: k, data: j.data };
      transition(renderOptions); renderThread(); syncShortlist();
    } catch { if (keyOf() === k) showError('AI research could not be reached. Your instant shortlist is still available.'); }
    finally { busy(adviseBtn, false); adviseBtn.querySelector('.btn-label').textContent = 'Research this with AI'; }
  });

  const askBtn = $('#ask-btn'), qEl = $('#question');
  async function ask(question) {
    question = question.trim(); if (!question || askBtn.disabled) return;
    const k = keyOf();
    const shown = ai && ai.key === k ? ai.data.options : recommend(state).options;
    busy(askBtn, true); showError('');
    try {
      const history = thread.filter((t) => t.key === k).flatMap((t) => [{ role: 'user', text: t.question }, { role: 'assistant', text: t.data.answer }]);
      const j = await callAI({ mode: 'ask', question, constraints: state, govObjectiveTitle: govTitle(), activeOptionTitles: shown.map((o) => o.title), history });
      if (keyOf() !== k) return;
      if (!j.ok) return showError(j.error);
      thread.push({ key: k, question, data: j.data }); qEl.value = ''; renderThread();
    } catch { if (keyOf() === k) showError('The expert could not answer right now. Your question is still in the box; try again.'); }
    finally { busy(askBtn, false); }
  }
  $('#ask-form').addEventListener('submit', (e) => { e.preventDefault(); ask(qEl.value); });
  $('#suggest').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { qEl.value = b.textContent; ask(b.textContent); } });

  syncForm(); renderOptions(); renderThread();

  /* ---------- Optimiser: customizable candidates ---------- */
  const UPK_PTS = { minimal: 2, moderate: 4, dedicated: 7 };
  const MAX_ITEMS = 6;
  const money = (v) => (v >= 1e5 ? `₹${(v / 1e5).toFixed(1).replace(/\.0$/, '')}L` : `₹${Math.round(v / 1000)}k`);
  // Case study keeps the original constants so its scores match the source app exactly.
  const caseModel = () => ({ source: 'case', unit: 'kL/mo', benefitLabel: 'Water saved', effRef: 24, upMax: 14, range: { min: 1e4, max: 95e3, step: 5e3, value: 5e4, umax: 14, uvalue: 10 },
    items: E.items.map((x) => ({ code: x.shortCode, name: x.name, cost: x.costInr, benefit: x.waterSavedKLD, impact: x.impactScore, upkeep: x.upkeepPts, note: x.govLink })) });
  function parseCost(s) {
    const vals = [...String(s || '').replace(/,/g, '').matchAll(/(\d+(?:\.\d+)?)\s*(cr|lakh|l|k)?/gi)].map(([, n, u]) => +n * ({ cr: 1e7, lakh: 1e5, l: 1e5, k: 1e3 }[(u || '').toLowerCase()] || 1));
    if (!vals.length) return 20000;
    const mid = vals.length > 1 ? (vals[0] + vals[1]) / 2 : vals[0];
    return Math.max(1000, Math.round(mid / 1000) * 1000);
  }
  function codeFor(title, used) {
    const w = String(title).replace(/[^A-Za-z ]/g, ' ').split(/\s+/).filter((x) => x.length > 2);
    let c = ((w[0]?.[0] || 'N') + (w[1]?.[0] || w[0]?.[1] || 'X')).toUpperCase();
    for (let n = 2; used.has(c); n++) c = c[0] + n;
    used.add(c); return c;
  }
  function shortlistModel() {
    const useAi = ai && ai.key === keyOf();
    const opts = (useAi ? ai.data.options : recommend(state).options).slice(0, MAX_ITEMS);
    const scores = opts.map((o, i) => o.score ?? opts.length - i);
    const lo = Math.min(...scores), hi = Math.max(...scores), used = new Set();
    return { source: 'mine', unit: 'impact pts', benefitLabel: 'Impact', dirty: false,
      items: opts.map((o, i) => ({ code: codeFor(o.title, used), name: o.title, cost: parseCost(o.costRange),
        benefit: Math.round(30 + 70 * (hi > lo ? (scores[i] - lo) / (hi - lo) : 1)),
        upkeep: UPK_PTS[o.upkeepTier] ?? (/stretch/i.test(o.fitLabel || '') ? 5 : 3), note: o.govTag || o.impactRange || '' })) };
  }

  // shortcut: `water` holds the model's benefit (kL/mo for the case, impact pts for custom) so the 3D view needs no rename.
  function solve(m, budget, upkeep, w) {
    const items = m.items, wsum = Math.max(1, w.waterImpact + w.costEfficiency + w.lowUpkeep), out = [];
    const totImpact = items.reduce((a, x) => a + (x.impact ?? x.benefit), 0) || 1;
    const effRef = m.effRef ?? (Math.max(...items.map((x) => x.benefit / Math.max(0.1, x.cost / 1e4))) || 1);
    const upMax = m.upMax ?? Math.max(1, items.reduce((a, x) => a + x.upkeep, 0));
    for (let mask = 1; mask < 1 << items.length; mask++) {
      const set = items.filter((_, i) => mask & (1 << i));
      const cost = set.reduce((a, x) => a + x.cost, 0), up = set.reduce((a, x) => a + x.upkeep, 0), water = set.reduce((a, x) => a + x.benefit, 0);
      const impact = set.reduce((a, x) => a + (x.impact ?? x.benefit), 0) / totImpact;
      const eff = cost > 0 ? Math.min(1, water / (cost / 1e4) / effRef) : 0, low = Math.max(0, 1 - up / upMax);
      const sc = Math.round(((w.waterImpact * impact + w.costEfficiency * eff + w.lowUpkeep * low) / wsum) * 100);
      out.push({ id: set.map((x) => x.code).join('+'), set, cost, up, water, score: sc, overB: cost > budget, overU: up > upkeep, ok: cost <= budget && up <= upkeep, pareto: false });
    }
    const ok = out.filter((c) => c.ok);
    for (const c of ok) c.pareto = !ok.some((o) => o !== c && o.cost <= c.cost && o.water >= c.water && (o.cost < c.cost || o.water > c.water));
    let best = null;
    for (const c of ok) if (!best || c.score > best.score || (c.score === best.score && (c.water > best.water || (c.water === best.water && c.cost < best.cost)))) best = c;
    return { all: out, okCount: ok.length, best };
  }

  const bEl = $('#budget'), uEl = $('#upkeep'), itemsEl = $('#items');
  $('#weights').innerHTML = E.weights.map((w, i) => `<label><input type="radio" name="w" value="${w.id}" ${i === 0 ? 'checked' : ''}><span>${esc(w.label)}</span></label>`).join('');
  let model = shortlistModel();
  let selected = null;

  function niceStep(raw) { const p = 10 ** Math.floor(Math.log10(raw)); return [1, 2, 5, 10].map((k) => k * p).find((s) => s >= raw); }
  function setRanges(fresh) {
    const r = model.range, totCost = model.items.reduce((a, x) => a + x.cost, 0), totUp = model.items.reduce((a, x) => a + x.upkeep, 0);
    const step = r?.step ?? Math.max(1000, niceStep(totCost / 30));
    bEl.step = step; bEl.min = r?.min ?? step; bEl.max = r?.max ?? Math.max(step * 2, Math.ceil(totCost / step) * step);
    uEl.min = 1; uEl.max = r?.umax ?? Math.max(2, totUp);
    if (fresh) { bEl.value = r?.value ?? Math.round((totCost * 0.55) / step) * step; uEl.value = r?.uvalue ?? Math.max(1, Math.ceil(totUp * 0.6)); }
    else { bEl.value = Math.min(+bEl.value, +bEl.max); uEl.value = Math.min(+uEl.value, +uEl.max); }
  }

  function renderEditor() {
    const n = model.items.length;
    itemsEl.innerHTML = model.items.map((x, i) => `<li class="item edit" data-i="${i}" data-code="${x.code}">
      <span class="code">${x.code}</span>
      <input class="it-name" value="${esc(x.name)}" maxlength="80" aria-label="Name of intervention ${x.code}">
      <button type="button" class="it-del" aria-label="Remove ${esc(x.name)}" ${n <= 1 ? 'disabled' : ''}>×</button>
      <div class="it-nums">
        <label>Cost ₹<input type="number" class="it-cost" min="1" step="1" value="${Math.round(x.cost / 1000)}" aria-label="Cost of ${x.code} in thousands of rupees">k</label>
        <label>${model.source === 'case' ? 'Saves' : 'Impact'}<input type="number" class="it-ben" min="0" step="1" value="${x.benefit}" aria-label="${model.benefitLabel} for ${x.code}">${model.source === 'case' ? 'kL/mo' : 'pts'}</label>
        <label>Upkeep<input type="number" class="it-up" min="0" max="20" step="1" value="${x.upkeep}" aria-label="Upkeep points for ${x.code}">pts</label>
      </div>
      ${x.note ? `<small>${esc(x.note)}</small>` : ''}
    </li>`).join('');
    $('#add-item').hidden = n >= MAX_ITEMS;
    $('#bundle-count').textContent = `${n} candidates, ${(1 << n) - 1} possible bundles`;
    document.querySelectorAll('#source button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.src === model.source));
    $('#src-note').textContent = model.source === 'case'
      ? 'Four real campus water interventions with measured savings. Edit any number to test your own site.'
      : 'Your shortlist from the assistant. Cost is the midpoint of each estimate; impact is scored by how well each option fits your problem. Edit any number, rename, add or remove options.';
  }
  function loadModel(m) { model = m; selected = null; setRanges(true); renderEditor(); buildPlot(); renderOpt(); }
  function changed(structural) { delete model.range; model.effRef = undefined; model.upMax = undefined; model.dirty = true; setRanges(false); if (structural) { renderEditor(); selected = null; } buildPlot(); renderOpt(); }

  itemsEl.addEventListener('input', (e) => {
    const li = e.target.closest('.item'); if (!li) return;
    const x = model.items[+li.dataset.i], v = e.target.valueAsNumber;
    if (e.target.classList.contains('it-name')) { x.name = e.target.value.trim() || x.code; model.dirty = true; renderOpt(); return; }
    if (!Number.isFinite(v) || v < 0) return; // keep last valid number while the field is mid-edit
    if (e.target.classList.contains('it-cost')) x.cost = Math.max(1, v) * 1000;
    else if (e.target.classList.contains('it-ben')) { x.benefit = v; delete x.impact; }
    else if (e.target.classList.contains('it-up')) x.upkeep = Math.min(20, v);
    changed(false);
  });
  itemsEl.addEventListener('click', (e) => {
    const del = e.target.closest('.it-del'); if (!del || model.items.length <= 1) return;
    model.items.splice(+del.closest('.item').dataset.i, 1); changed(true);
  });
  $('#add-item').addEventListener('click', () => {
    if (model.items.length >= MAX_ITEMS) return;
    const used = new Set(model.items.map((x) => x.code)), avg = Math.round(model.items.reduce((a, x) => a + x.benefit, 0) / model.items.length) || 30;
    model.items.push({ code: codeFor('New option', used), name: 'New intervention', cost: 20000, benefit: avg, upkeep: 3, note: '' });
    changed(true);
    itemsEl.querySelector('.item:last-child .it-name')?.select();
  });
  $('#source').addEventListener('click', (e) => { const b = e.target.closest('button[data-src]'); if (b) loadModel(b.dataset.src === 'case' ? caseModel() : shortlistModel()); });
  $('#to-opt').addEventListener('click', () => {
    loadModel(shortlistModel());
    if (window.lenis) window.lenis.scrollTo('#optimiser', { offset: -40, duration: 1.4 }); else $('#optimiser').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  });
  // follow the assistant until the user edits the candidates by hand
  syncShortlist = () => { if (model.source === 'mine' && !model.dirty) loadModel(shortlistModel()); };

  // plot scaffold, rebuilt whenever the candidates change
  const W = 640, H = 380, L = 56, R = 18, T = 18, B = 40;
  let XMAX = 1, YMAX = 1;
  const sx = (v) => L + (v / XMAX) * (W - L - R), sy = (v) => H - B - (v / YMAX) * (H - T - B);
  const svg = $('#plot');
  const ns = 'http://www.w3.org/2000/svg';
  let dotsG;
  function buildPlot() {
    XMAX = +bEl.max;
    const totBen = model.items.reduce((a, x) => a + x.benefit, 0) || 1, ys = niceStep(totBen / 4);
    YMAX = Math.ceil(totBen / ys) * ys;
    const yt = [0, 1, 2, 3, 4].map((k) => Math.round((YMAX * k) / 4)), xt = [0, 0.25, 0.5, 0.75, 1].map((f) => XMAX * f);
    const gridY = yt.map((v) => `<line x1="${L}" x2="${W - R}" y1="${sy(v)}" y2="${sy(v)}"/><text x="${L - 10}" y="${sy(v) + 4}" text-anchor="end">${v}</text>`).join('');
    const gridX = xt.map((v) => `<text x="${sx(v)}" y="${H - B + 22}" text-anchor="middle">${money(v)}</text>`).join('');
    svg.innerHTML = `<rect class="over" y="${T}" height="${H - T - B}"/><g class="grid axis">${gridY}${gridX}<text x="${L}" y="${T - 4}">${esc(model.benefitLabel)} (${esc(model.unit)})</text></g>
      <line class="budget-line" x1="0" x2="0" y1="${T}" y2="${H - B}"/><text class="budget-label" x="6" y="${T + 14}"></text>
      <path class="frontier"/><g class="dots"></g>`;
    dotsG = svg.querySelector('.dots');
    for (const c of solve(model, +bEl.value, +uEl.value, E.weights[0].weights).all) {
      const g = document.createElementNS(ns, 'g');
      g.setAttribute('class', 'dot'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.dataset.id = c.id;
      g.style.transform = `translate(${sx(c.cost)}px, ${sy(c.water)}px)`;
      g.innerHTML = `<circle r="7"/><text y="-13" text-anchor="middle">${c.id}</text>`;
      dotsG.appendChild(g);
    }
  }
  svg.addEventListener('click', (e) => { const g = e.target.closest('.dot'); if (g) { selected = selected === g.dataset.id ? null : g.dataset.id; renderOpt(); } });
  svg.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.dot')) { e.preventDefault(); e.target.closest('.dot').dispatchEvent(new MouseEvent('click', { bubbles: true })); } });

  // count-up for the headline stats
  const shown = new Map();
  function countTo(el, to, fmt) {
    const from = shown.get(el) ?? to; shown.set(el, to);
    if (reduced || from === to) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), d = 450;
    const step = (t) => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(Math.round(from + (to - from) * e)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  function renderOpt() {
    const budget = +bEl.value, upkeep = +uEl.value;
    const w = E.weights.find((x) => x.id === document.querySelector('input[name=w]:checked').value).weights;
    setFill(bEl); setFill(uEl);
    $('#budget-out').textContent = money(budget);
    $('#upkeep-out').textContent = `${upkeep} pts`;
    const r = solve(model, budget, upkeep, w);
    const focus = r.all.find((c) => c.id === selected) || r.best;
    const total = r.all.length;

    itemsEl.querySelectorAll('.item').forEach((li) => li.classList.toggle('in', !!r.best?.set.some((x) => x.code === li.dataset.code)));

    const best = $('#best');
    best.classList.toggle('none', !focus);
    if (!focus) {
      best.innerHTML = `<div class="best-top"><span>No bundle fits</span><span>0 of ${total} fit your limits</span></div><h3>Raise the budget or upkeep capacity, or lower an option's cost or upkeep.</h3>`;
    } else {
      const isBest = focus === r.best;
      if (!best.querySelector('.stats')) best.innerHTML = `<div class="best-top"><strong class="bt-l"></strong><span class="bt-r"></span></div><h3></h3><div class="stats">
        <div class="stat" data-s="cost"><span>Total cost</span><b></b></div><div class="stat"><span class="ben-label"></span><b data-s="water"></b></div>
        <div class="stat" data-s="up"><span>Upkeep load</span><b></b></div><div class="stat"><span>Score</span><b data-s="score"></b></div></div>`;
      best.querySelector('.bt-l').textContent = isBest ? 'Best plan that fits' : focus.ok ? 'Inspecting a bundle that fits' : 'Inspecting a bundle over your limits';
      best.querySelector('.bt-r').textContent = `${r.okCount} of ${total} bundles fit`;
      best.querySelector('h3').textContent = focus.set.map((x) => x.name).join(' + ');
      best.querySelector('.ben-label').textContent = model.benefitLabel;
      best.querySelector('[data-s=cost]').classList.toggle('warn', focus.overB);
      best.querySelector('[data-s=up]').classList.toggle('warn', focus.overU);
      countTo(best.querySelector('[data-s=cost] b'), focus.cost, money);
      countTo(best.querySelector('[data-s=water]'), focus.water, (v) => `${v} ${model.source === 'case' ? 'kL/mo' : 'pts'}`);
      countTo(best.querySelector('[data-s=up] b'), focus.up, (v) => `${v} / ${upkeep}`);
      countTo(best.querySelector('[data-s=score]'), focus.score, (v) => `${v}`);
    }

    // plot
    const bx = sx(Math.min(budget, XMAX));
    svg.querySelector('.budget-line').style.transform = `translateX(${bx}px)`;
    const lab = svg.querySelector('.budget-label'); lab.textContent = `Budget ${money(budget)}`; lab.style.transform = `translateX(${bx}px)`;
    const over = svg.querySelector('.over'); over.setAttribute('x', bx); over.setAttribute('width', Math.max(0, W - R - bx));
    const front = r.all.filter((c) => c.pareto).sort((a, b) => a.cost - b.cost);
    svg.querySelector('.frontier').setAttribute('d', front.length ? 'M' + front.map((c) => `${sx(c.cost)},${sy(c.water)}`).join('L') : '');
    for (const c of r.all) {
      const g = dotsG.querySelector(`[data-id="${c.id}"]`); if (!g) continue;
      g.setAttribute('class', `dot ${c.ok ? 'ok' : 'no'}${c === r.best ? ' opt' : ''}${c.id === selected ? ' sel' : ''}`);
      g.querySelector('circle').setAttribute('r', c === r.best ? 11 : c.pareto ? 8 : 6);
      g.setAttribute('aria-label', `${c.id}: ${money(c.cost)}, ${c.water} ${model.unit}, ${c.up} upkeep points, ${c.ok ? 'fits your limits' : 'over a limit'}${c === r.best ? ', best plan' : ''}`);
      g.setAttribute('aria-pressed', c.id === selected);
    }
    // hand state to the 3D view (opt3d.js), which may load after this runs
    window.__optState = { all: r.all, best: r.best, budget, upkeep, selected,
      key: model.source + ':' + model.items.map((x) => x.code + x.cost + '/' + x.benefit + '/' + x.upkeep).join(','),
      xMax: XMAX, yMax: YMAX, zMax: +uEl.max, unit: model.source === 'case' ? 'kL' : 'pts', benefitLabel: model.benefitLabel };
    document.dispatchEvent(new CustomEvent('opt:update', { detail: window.__optState }));
  }
  [bEl, uEl].forEach((el) => el.addEventListener('input', renderOpt));
  document.addEventListener('opt:select', (e) => { selected = selected === e.detail ? null : e.detail; renderOpt(); });
  $('#weights').addEventListener('change', renderOpt);
  loadModel(model);

  // self-check: the case study must match the original app (9 bundles fit, LD+TA+AW best, score 60 at ₹50k / 10 pts, balanced)
  const chk = solve(caseModel(), 5e4, 10, E.weights[0].weights);
  console.assert(chk.okCount === 9 && chk.best.id === 'LD+TA+AW' && chk.best.score === 60, 'optimiser drifted from original', chk);
  console.assert(parseCost('₹8k–₹22k') === 15000 && parseCost('₹25k–₹1L') === 63000 && parseCost('₹1L+') === 100000, 'parseCost', parseCost('₹25k–₹1L'));
})();
