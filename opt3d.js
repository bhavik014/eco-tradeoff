// Optimiser: 15 bundles in cost × upkeep × water space, with sliding constraint walls.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const wrap = document.getElementById('plot3d');
const canvas = document.getElementById('opt-canvas');
const labels = document.getElementById('opt-labels');
const flat = document.getElementById('plot-flat');
const toggle = document.getElementById('view-toggle');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer = null;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch { /* flat view only */ }

function setView(v) {
  const is3d = v === '3d' && renderer;
  wrap.hidden = !is3d; flat.hidden = !!is3d;
  toggle.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === (is3d ? '3d' : 'flat')));
}
toggle.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setView(b.dataset.view); });
if (!renderer) { toggle.hidden = true; setView('flat'); } else { setView('3d'); build(); }

function build() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(11, 8.5, 12);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: true, enableZoom: false, enablePan: false, autoRotate: !reduced, autoRotateSpeed: 0.7, minPolarAngle: 0.35, maxPolarAngle: 1.45 });
  controls.target.set(0, 2.2, 0);
  controls.addEventListener('start', () => { controls.autoRotate = false; });

  scene.add(new THREE.HemisphereLight(0xe8f0ff, 0x15212c, 1.2));
  const key = new THREE.DirectionalLight(0xffffff, 2); key.position.set(6, 12, 8); scene.add(key);

  const XS = 10, ZS = 7, YS = 6;
  let XM = 95000, YM = 120, ZM = 14, dataKey = '';
  const X = (c) => (c / XM) * XS - XS / 2, Z = (u) => (u / ZM) * ZS - ZS / 2, Y = (w) => (w / YM) * YS;

  // floor + grid
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(XS, ZS), new THREE.MeshStandardMaterial({ color: 0x1d2c39, roughness: 1 }));
  floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const gl = [];
  for (const c of [0, 25000, 50000, 75000, 95000]) gl.push(X(c), 0.01, -ZS / 2, X(c), 0.01, ZS / 2);
  for (const u of [0, 2, 4, 6, 8, 10, 12, 14]) gl.push(-XS / 2, 0.01, Z(u), XS / 2, 0.01, Z(u));
  for (const w of [30, 60, 90, 120]) gl.push(-XS / 2, Y(w), -ZS / 2, XS / 2, Y(w), -ZS / 2, -XS / 2, Y(w), -ZS / 2, -XS / 2, Y(w), ZS / 2);
  const gridGeo = new THREE.BufferGeometry(); gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gl, 3));
  scene.add(new THREE.LineSegments(gridGeo, new THREE.LineBasicMaterial({ color: 0x3a4b59 })));

  // feasible region box (origin at min corner) + constraint walls
  const boxGeo = new THREE.BoxGeometry(1, 1, 1); boxGeo.translate(0.5, 0.5, 0.5);
  const region = new THREE.Mesh(boxGeo, new THREE.MeshBasicMaterial({ color: 0xcfe6b8, transparent: true, opacity: 0.06, depthWrite: false }));
  const regionEdges = new THREE.LineSegments(new THREE.EdgesGeometry(boxGeo), new THREE.LineBasicMaterial({ color: 0xcfe6b8, transparent: true, opacity: 0.45 }));
  const regionG = new THREE.Group(); regionG.add(region, regionEdges); regionG.position.set(-XS / 2, 0, -ZS / 2); scene.add(regionG);

  const wall = (w, h, color) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })));
    g.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(w, h)), new THREE.LineBasicMaterial({ color })));
    scene.add(g); return g;
  };
  const bWall = wall(ZS, YS + 0.5, 0xd99a1e); bWall.rotation.y = Math.PI / 2; bWall.position.y = (YS + 0.5) / 2;
  const uWall = wall(XS, YS + 0.5, 0x8eb8de); uWall.position.y = (YS + 0.5) / 2;

  // points
  const sphere = new THREE.SphereGeometry(0.22, 24, 16), stemGeo = new THREE.CylinderGeometry(0.02, 0.02, 1, 6); stemGeo.translate(0, 0.5, 0);
  const M = {
    ok: new THREE.MeshStandardMaterial({ color: 0xcfe6b8, emissive: 0x3d5a2a, roughness: 0.4 }),
    no: new THREE.MeshStandardMaterial({ color: 0xb4482f, transparent: true, opacity: 0.4, roughness: 0.6 }),
    opt: new THREE.MeshStandardMaterial({ color: 0xffc04d, emissive: 0xb36b00, emissiveIntensity: 1.2, roughness: 0.3 }),
  };
  const stemM = { ok: new THREE.MeshBasicMaterial({ color: 0x6f8a62 }), no: new THREE.MeshBasicMaterial({ color: 0x5a2c24 }), opt: new THREE.MeshBasicMaterial({ color: 0xd99a1e }) };
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.03, 8, 48), new THREE.MeshBasicMaterial({ color: 0xffd27a }));
  const selRing = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.025, 8, 48), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  scene.add(halo, selRing);
  const pts = new Map();
  const frontierGeo = new THREE.BufferGeometry();
  const frontier = new THREE.Line(frontierGeo, new THREE.LineBasicMaterial({ color: 0x8eb8de }));
  scene.add(frontier);

  const lab = (cls, text) => { const d = document.createElement('div'); d.className = 'l3 ' + cls; d.textContent = text; labels.appendChild(d); return d; };
  const axisLabels = [
    [lab('axis', 'Cost'), new THREE.Vector3(XS / 2 + 0.6, 0, ZS / 2 + 0.3)],
    [lab('axis', 'Upkeep'), new THREE.Vector3(-XS / 2 - 0.4, 0, ZS / 2 + 0.8)],
    [lab('axis', 'Water saved'), new THREE.Vector3(-XS / 2, YS + 0.6, -ZS / 2)],
  ];
  const benAxis = axisLabels[2][0];
  const money = (v) => (v >= 1e5 ? `₹${(v / 1e5).toFixed(1).replace(/\.0$/, '')}L` : `₹${Math.round(v / 1000)}k`);
  const xTicks = [0.25, 0.5, 0.75].map((f) => [lab('tick', ''), new THREE.Vector3(f * XS - XS / 2, 0, ZS / 2 + 0.45), f]);
  const yTicks = [0.25, 0.5, 0.75, 1].map((f) => [lab('tick', ''), new THREE.Vector3(-XS / 2 - 0.3, f * YS, -ZS / 2), f]);
  axisLabels.push(...xTicks, ...yTicks);
  const bLab = lab('wall b', ''), uLab = lab('wall u', '');
  const hoverLab = lab('pt', ''), optLab = lab('pt opt', ''), selLab = lab('pt sel', '');

  let state = null, budgetX = X(50000), upkeepZ = Z(10), tgtB = budgetX, tgtU = upkeepZ;
  function apply(d) {
    state = d;
    if (d.key && d.key !== dataKey) {
      // candidates changed: rescale axes and rebuild the points
      dataKey = d.key; XM = d.xMax || XM; YM = d.yMax || YM; ZM = d.zMax || ZM;
      for (const p of pts.values()) scene.remove(p.s, p.st);
      pts.clear();
      benAxis.textContent = d.benefitLabel || 'Benefit';
      xTicks.forEach(([el, , f]) => { el.textContent = money(XM * f); });
      yTicks.forEach(([el, , f]) => { el.textContent = `${Math.round(YM * f)} ${d.unit || ''}`; });
    }
    tgtB = X(Math.min(d.budget, XM)); tgtU = Z(d.upkeep);
    for (const c of d.all) {
      let p = pts.get(c.id);
      if (!p) {
        const s = new THREE.Mesh(sphere, M.ok), st = new THREE.Mesh(stemGeo, stemM.ok);
        s.userData.id = c.id; s.position.set(X(c.cost), Y(c.water), Z(c.up));
        st.position.set(X(c.cost), 0, Z(c.up)); st.scale.y = Y(c.water);
        scene.add(s, st); p = { s, st, k: 0, kv: 0, kind: '' }; pts.set(c.id, p);
      }
      const kind = c === d.best ? 'opt' : c.ok ? 'ok' : 'no';
      if (kind !== p.kind) { p.kind = kind; p.s.material = M[kind]; p.st.material = stemM[kind]; p.k = 0.4; }
    }
    const front = d.all.filter((c) => c.pareto).sort((a, b) => a.cost - b.cost).map((c) => new THREE.Vector3(X(c.cost), Y(c.water), Z(c.up)));
    // fresh geometry each time: setFromPoints can't resize an existing buffer
    frontier.geometry.dispose();
    frontier.geometry = new THREE.BufferGeometry().setFromPoints(front.length > 1 ? front : [new THREE.Vector3(), new THREE.Vector3()]);
    bLab.textContent = `Budget ${money(d.budget)}`; uLab.textContent = `Upkeep ${d.upkeep} pts`;
    optLab.textContent = d.best ? `Best: ${d.best.id}` : '';
    const sel = d.all.find((c) => c.id === d.selected);
    selLab.textContent = sel && sel !== d.best ? sel.id : '';
  }
  document.addEventListener('opt:update', (e) => apply(e.detail));
  if (window.__optState) apply(window.__optState);

  // picking
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let hover = null, downAt = null;
  const pick = (e) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return ray.intersectObjects([...pts.values()].map((p) => p.s))[0]?.object.userData.id ?? null;
  };
  canvas.addEventListener('pointermove', (e) => { hover = pick(e); canvas.style.cursor = hover ? 'pointer' : 'grab'; });
  canvas.addEventListener('pointerleave', () => { hover = null; });
  canvas.addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', (e) => {
    if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 5) return;
    const id = pick(e);
    if (id) document.dispatchEvent(new CustomEvent('opt:select', { detail: id }));
  });

  let W = 1, H = 1;
  new ResizeObserver(() => { W = wrap.clientWidth; H = wrap.clientHeight; if (!W) return; renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); }).observe(wrap);
  let visible = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(wrap);

  const v = new THREE.Vector3();
  const place = (el, vec, show = true) => {
    v.copy(vec).project(camera);
    el.style.transform = `translate(${(v.x * 0.5 + 0.5) * W}px, ${(-v.y * 0.5 + 0.5) * H}px)`;
    el.style.opacity = show && v.z < 1 && el.textContent ? 1 : 0;
  };
  const clock = new THREE.Clock();
  (function loop() {
    requestAnimationFrame(loop);
    if (!visible || wrap.hidden || !state) return;
    const t = clock.getElapsedTime();
    controls.update();
    const ease = reduced ? 1 : 0.12;
    budgetX += (tgtB - budgetX) * ease; upkeepZ += (tgtU - upkeepZ) * ease;
    bWall.position.set(budgetX, bWall.position.y, 0); uWall.position.set(0, uWall.position.y, upkeepZ);
    regionG.scale.set(Math.max(0.001, budgetX + XS / 2), YS + 0.5, Math.max(0.001, upkeepZ + ZS / 2));

    for (const [id, p] of pts) {
      // pop when state changes
      p.kv = p.kv * 0.7 + (0 - p.k) * 0.18; p.k += p.kv;
      const base = p.kind === 'opt' ? 1.6 : p.kind === 'ok' ? 1 : 0.8;
      const hov = id === hover ? 1.3 : 1;
      p.s.scale.setScalar(base * hov * (1 + p.k));
    }
    const best = state.best && pts.get(state.best.id);
    halo.visible = !!best;
    if (best) { halo.position.copy(best.s.position); halo.rotation.set(t * 1.3, t * 0.9, 0); halo.scale.setScalar(1.5 + Math.sin(t * 3) * 0.15); }
    const sel = state.selected && pts.get(state.selected);
    selRing.visible = !!sel;
    if (sel) { selRing.position.copy(sel.s.position); selRing.lookAt(camera.position); }

    renderer.render(scene, camera);
    for (const [el, p] of axisLabels) place(el, p);
    place(bLab, new THREE.Vector3(budgetX, YS + 0.7, ZS / 2));
    place(uLab, new THREE.Vector3(XS / 2, YS + 0.7, upkeepZ));
    place(optLab, best ? best.s.position.clone().add(new THREE.Vector3(0, 0.75, 0)) : v, !!best);
    place(selLab, sel ? sel.s.position.clone().add(new THREE.Vector3(0, 0.7, 0)) : v, !!sel);
    hoverLab.textContent = hover && hover !== state.best?.id && hover !== state.selected ? hover : '';
    place(hoverLab, hover ? pts.get(hover).s.position.clone().add(new THREE.Vector3(0, 0.6, 0)) : v, !!hover);
  })();
}
