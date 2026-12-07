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
  $('#pins').innerHTML = E.hotspots.filter((h) => parseFloat(h.left) > 60).map((h) => `<div class="pin" style="top:${h.top};left:${h.left}"><i></i><span>${esc(h.label)}<small>${esc(h.domain)}</small></span></div>`).join('');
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

  /* ---------- Ticker, principles ---------- */
  const tick = ['UN SDG 06 Clean water', 'Jal Shakti Abhiyan', 'Mission LiFE', 'Swachh Bharat Mission 2.0', 'National Solar Mission and Net Zero 2070', 'National Clean Air Programme', 'Green India Mission', 'UN SDG 13 Climate action'];
  $('#ticker').innerHTML = [...tick, ...tick].map((t) => `<span>${t}</span>`).join('');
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
    $('#assistant').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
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

  function update() { transition(renderOptions); renderThread(); showError(''); }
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
      transition(renderOptions); renderThread();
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

  /* ---------- Optimiser (ported solver) ---------- */
  function solve(budget, upkeep, w) {
    const items = E.items, wsum = Math.max(1, w.waterImpact + w.costEfficiency + w.lowUpkeep), out = [];
    for (let mask = 1; mask < 1 << items.length; mask++) {
      const set = items.filter((_, i) => mask & (1 << i));
      const cost = set.reduce((a, x) => a + x.costInr, 0), up = set.reduce((a, x) => a + x.upkeepPts, 0), water = set.reduce((a, x) => a + x.waterSavedKLD, 0);
      const impact = set.reduce((a, x) => a + x.impactScore, 0) / 126;
      const eff = cost > 0 ? Math.min(1, water / (cost / 1e4) / 24) : 0, low = Math.max(0, 1 - up / 14);
      const sc = Math.round(((w.waterImpact * impact + w.costEfficiency * eff + w.lowUpkeep * low) / wsum) * 100);
      out.push({ id: set.map((x) => x.shortCode).join('+'), set, cost, up, water, score: sc, overB: cost > budget, overU: up > upkeep, ok: cost <= budget && up <= upkeep, pareto: false });
    }
    const ok = out.filter((c) => c.ok);
    for (const c of ok) c.pareto = !ok.some((o) => o !== c && o.cost <= c.cost && o.water >= c.water && (o.cost < c.cost || o.water > c.water));
    let best = null;
    for (const c of ok) if (!best || c.score > best.score || (c.score === best.score && (c.water > best.water || (c.water === best.water && c.cost < best.cost)))) best = c;
    return { all: out, okCount: ok.length, best };
  }

  const bEl = $('#budget'), uEl = $('#upkeep');
  $('#weights').innerHTML = E.weights.map((w, i) => `<label><input type="radio" name="w" value="${w.id}" ${i === 0 ? 'checked' : ''}><span>${esc(w.label)}</span></label>`).join('');
  $('#items').innerHTML = E.items.map((x) => `<li class="item" data-code="${x.shortCode}"><span class="code">${x.shortCode}</span><b>${esc(x.name)}</b><span class="price">₹${x.costInr / 1000}k</span><small>${x.waterSavedKLD} kL/mo saved, ${x.upkeepPts} upkeep pts. ${esc(x.govLink)}</small></li>`).join('');

  // plot scaffold
  const W = 640, H = 380, L = 52, R = 18, T = 18, B = 40, XMAX = 95000, YMAX = 120;
  const sx = (v) => L + (v / XMAX) * (W - L - R), sy = (v) => H - B - (v / YMAX) * (H - T - B);
  const svg = $('#plot');
  const ns = 'http://www.w3.org/2000/svg';
  const gridY = [0, 30, 60, 90, 120].map((v) => `<line x1="${L}" x2="${W - R}" y1="${sy(v)}" y2="${sy(v)}"/><text x="${L - 10}" y="${sy(v) + 4}" text-anchor="end">${v}</text>`).join('');
  const gridX = [0, 25000, 50000, 75000, 95000].map((v) => `<text x="${sx(v)}" y="${H - B + 22}" text-anchor="middle">₹${v / 1000}k</text>`).join('');
  svg.innerHTML = `<rect class="over" y="${T}" height="${H - T - B}"/><g class="grid axis">${gridY}${gridX}<text x="${L}" y="${T - 4}" >kL saved / month</text></g>
    <line class="budget-line" x1="0" x2="0" y1="${T}" y2="${H - B}"/><text class="budget-label" x="6" y="${T + 14}"></text>
    <path class="frontier"/><g class="dots"></g>`;
  const dotsG = svg.querySelector('.dots');
  let selected = null;
  const first = solve(5e4, 10, E.weights[0].weights);
  for (const c of first.all) {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'dot'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.dataset.id = c.id;
    g.style.transform = `translate(${sx(c.cost)}px, ${sy(c.water)}px)`;
    g.innerHTML = `<circle r="7"/><text y="-13" text-anchor="middle">${c.id}</text>`;
    dotsG.appendChild(g);
  }
  dotsG.addEventListener('click', (e) => { const g = e.target.closest('.dot'); if (g) { selected = selected === g.dataset.id ? null : g.dataset.id; renderOpt(); } });
  dotsG.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.dot')) { e.preventDefault(); e.target.closest('.dot').dispatchEvent(new MouseEvent('click', { bubbles: true })); } });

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
    $('#budget-out').textContent = `₹${budget / 1000}k`;
    $('#upkeep-out').textContent = `${upkeep} pts`;
    const r = solve(budget, upkeep, w);
    const focus = r.all.find((c) => c.id === selected) || r.best;

    document.querySelectorAll('.item').forEach((li) => li.classList.toggle('in', !!r.best?.set.some((x) => x.shortCode === li.dataset.code)));

    const best = $('#best');
    best.classList.toggle('none', !focus);
    if (!focus) {
      best.innerHTML = `<div class="best-top"><span>No bundle fits</span><span>0 of 15 fit your limits</span></div><h3>Raise the budget or upkeep capacity to unlock a plan.</h3>`;
    } else {
      const isBest = focus === r.best;
      if (!best.querySelector('.stats')) best.innerHTML = `<div class="best-top"><strong class="bt-l"></strong><span class="bt-r"></span></div><h3></h3><div class="stats">
        <div class="stat" data-s="cost"><span>Total cost</span><b></b></div><div class="stat"><span>Water saved</span><b data-s="water"></b></div>
        <div class="stat" data-s="up"><span>Upkeep load</span><b></b></div><div class="stat"><span>Score</span><b data-s="score"></b></div></div>`;
      best.querySelector('.bt-l').textContent = isBest ? 'Best plan that fits' : focus.ok ? 'Inspecting a bundle that fits' : 'Inspecting a bundle over your limits';
      best.querySelector('.bt-r').textContent = `${r.okCount} of 15 bundles fit`;
      best.querySelector('h3').textContent = focus.set.map((x) => x.name).join(' + ');
      best.querySelector('[data-s=cost]').classList.toggle('warn', focus.overB);
      best.querySelector('[data-s=up]').classList.toggle('warn', focus.overU);
      countTo(best.querySelector('[data-s=cost] b'), focus.cost / 1000, (v) => `₹${v}k`);
      countTo(best.querySelector('[data-s=water]'), focus.water, (v) => `${v} kL/mo`);
      countTo(best.querySelector('[data-s=up] b'), focus.up, (v) => `${v} / ${upkeep}`);
      countTo(best.querySelector('[data-s=score]'), focus.score, (v) => `${v}`);
    }

    // plot
    const bx = sx(Math.min(budget, XMAX));
    svg.querySelector('.budget-line').style.transform = `translateX(${bx}px)`;
    const lab = svg.querySelector('.budget-label'); lab.textContent = `Budget ₹${budget / 1000}k`; lab.style.transform = `translateX(${bx}px)`;
    const over = svg.querySelector('.over'); over.setAttribute('x', bx); over.setAttribute('width', Math.max(0, W - R - bx));
    const front = r.all.filter((c) => c.pareto).sort((a, b) => a.cost - b.cost);
    svg.querySelector('.frontier').setAttribute('d', front.length ? 'M' + front.map((c) => `${sx(c.cost)},${sy(c.water)}`).join('L') : '');
    for (const c of r.all) {
      const g = dotsG.querySelector(`[data-id="${c.id}"]`);
      g.setAttribute('class', `dot ${c.ok ? 'ok' : 'no'}${c === r.best ? ' opt' : ''}${c.id === selected ? ' sel' : ''}`);
      g.querySelector('circle').setAttribute('r', c === r.best ? 11 : c.pareto ? 8 : 6);
      g.setAttribute('aria-label', `${c.id}: ₹${c.cost / 1000}k, ${c.water} kL per month, ${c.up} upkeep points, ${c.ok ? 'fits your limits' : 'over a limit'}${c === r.best ? ', best plan' : ''}`);
      g.setAttribute('aria-pressed', c.id === selected);
    }
  }
  [bEl, uEl].forEach((el) => el.addEventListener('input', renderOpt));
  $('#weights').addEventListener('change', renderOpt);
  renderOpt();

  // self-check: original app reports 9 feasible bundles and LD+TA+AW best at ₹50k / 10 pts, balanced
  const chk = solve(5e4, 10, E.weights[0].weights);
  console.assert(chk.okCount === 9 && chk.best.id === 'LD+TA+AW' && chk.best.score === 60, 'optimiser drifted from original', chk);
})();
