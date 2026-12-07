// Hero: a floating campus island that the ambition slider builds in real time.
import * as THREE from 'three';

const hero = document.querySelector('.hero');
const canvas = document.getElementById('island');
const labelsEl = document.getElementById('labels');
const amb = document.getElementById('ambition');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer = null;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch { /* photo fallback stays */ }
if (renderer) build();

function build() {
  hero.classList.add('has-3d');
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 300);

  scene.add(new THREE.HemisphereLight(0xdfeaff, 0x40261a, 1.1));
  const sun = new THREE.DirectionalLight(0xfff0d2, 2.6);
  sun.position.set(14, 22, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 });
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x8eb8de, 0.9);
  rim.position.set(-16, 6, -12);
  scene.add(rim);

  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.85, ...o });
  const mesh = (geo, m, x = 0, y = 0, z = 0) => { const k = new THREE.Mesh(geo, m); k.position.set(x, y, z); k.castShadow = k.receiveShadow = true; return k; };
  let seed = 7;
  const rand = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  const island = new THREE.Group();
  scene.add(island);

  // Landmass: grass cap over laterite strata, tapering to a point
  island.add(mesh(new THREE.CylinderGeometry(10, 9.6, 0.8, 11), mat(0x6c9b53), 0, -0.4, 0));
  const s1 = mesh(new THREE.CylinderGeometry(9.6, 7.1, 2.4, 11), mat(0xb4482f), 0, -2, 0); s1.rotation.y = 0.25; island.add(s1);
  const s2 = mesh(new THREE.CylinderGeometry(7.1, 2.6, 3.4, 11), mat(0x7f3524), 0, -4.9, 0); s2.rotation.y = 0.5; island.add(s2);
  const tip = mesh(new THREE.ConeGeometry(2.6, 2.6, 11), mat(0x55231a), 0, -7.9, 0); tip.rotation.x = Math.PI; island.add(tip);
  const lime = mat(0xe4e6df);
  island.add(mesh(new THREE.BoxGeometry(17, 0.06, 0.9), lime, 0, 0.03, 0.2));
  island.add(mesh(new THREE.BoxGeometry(0.9, 0.06, 17), lime, 0.2, 0.03, 0));

  // Floating rocks
  const rocks = [];
  for (let i = 0; i < 7; i++) {
    const r = mesh(new THREE.DodecahedronGeometry(0.4 + rand() * 0.7, 0), mat(i % 2 ? 0xb4482f : 0x7f3524));
    const a = (i / 7) * Math.PI * 2;
    r.userData = { a, rad: 11 + rand() * 3, y: -3 - rand() * 5, sp: 0.1 + rand() * 0.2 };
    rocks.push(r); island.add(r);
  }

  // Growth units: each pops in (spring) once the slider passes its threshold
  const units = [];
  const unit = (obj, th, spin = 0) => { obj.userData.base = obj.scale.clone(); obj.userData.th = th; obj.userData.spin = spin; obj.userData.s = 0; obj.userData.v = 0; obj.userData.ry = obj.rotation.y; obj.scale.setScalar(1e-4); units.push(obj); island.add(obj); return obj; };

  // Campus blocks (always there)
  const blockMat = mat(0xeae4d6), bandMat = mat(0x8fa6b8, { roughness: 0.3, metalness: 0.4 });
  const block = (w, h, d, x, z) => {
    const g = new THREE.Group();
    g.add(mesh(new THREE.BoxGeometry(w, h, d), blockMat, 0, h / 2, 0));
    for (let y = 0.7; y < h - 0.2; y += 0.85) g.add(mesh(new THREE.BoxGeometry(w + 0.04, 0.22, d + 0.04), bandMat, 0, y, 0));
    g.position.set(x, 0, z); island.add(g); return g;
  };
  block(4.4, 2.6, 3.1, -3.4, -2.8);
  block(3, 3.6, 3, 3.6, -3.6);
  block(3.8, 1.8, 2.6, -3.9, 3.4);

  // Tight: 3-stream bins + compost
  [[0x2e8b57, -5.2], [0x2b6cb0, -4.6], [0x30343a, -4.0]].forEach(([c, x], i) => unit(mesh(new THREE.BoxGeometry(0.45, 0.62, 0.45), mat(c), x, 0.31, 5.2), 0.01 + i * 0.03, 1));
  unit(mesh(new THREE.BoxGeometry(1, 0.55, 0.7), mat(0x6b4a2b), -2.8, 0.28, 5.2), 0.18);

  // A few street trees from the start
  const leaf = [0x2e6a45, 0x3d8a4f, 0x58a35a, 0x2a5e3f].map((c) => mat(c));
  const bark = mat(0x5a3b26);
  const tree = (x, z, h = 1) => {
    const g = new THREE.Group();
    g.add(mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.7 * h, 6), bark, 0, 0.35 * h, 0));
    const r = (0.42 + rand() * 0.35) * h;
    g.add(mesh(new THREE.IcosahedronGeometry(r, 0), leaf[Math.floor(rand() * leaf.length)], 0, 0.7 * h + r * 0.6, 0));
    if (rand() > 0.5) g.add(mesh(new THREE.IcosahedronGeometry(r * 0.7, 0), leaf[Math.floor(rand() * leaf.length)], r * 0.4, 0.7 * h + r * 1.2, 0));
    g.position.set(x, 0, z); g.rotation.y = rand() * 6; return g;
  };
  [[-1.2, -6.5], [1.6, -7.2], [-7.4, -0.8], [-7.8, 1.5], [7.6, -1.2], [-1.4, 7.4]].forEach(([x, z]) => unit(tree(x, z, 0.9), 0));

  // Balanced: rooftop tanks + ground storage
  const tankMat = mat(0x2b5f8e, { roughness: 0.5, metalness: 0.2 });
  [[2.9, -3.0], [4.2, -3.0], [3.55, -4.3]].forEach(([x, z], i) => unit(mesh(new THREE.CylinderGeometry(0.5, 0.5, 1, 14), tankMat, x, 4.1, z), 0.26 + i * 0.04));
  unit(mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.6, 16), tankMat, 6.2, 0.8, -4.6), 0.38);

  // Native grove (Miyawaki) in the open quadrant
  let planted = 0;
  while (planted < 36) {
    const x = 0.9 + rand() * 7.6, z = 1.4 + rand() * 7.2;
    if (Math.hypot(x, z) > 8.6 || Math.hypot(x - 5, z - 2.2) < 2.3) continue;
    unit(tree(x, z, 0.8 + rand() * 0.7), 0.42 + rand() * 0.3);
    planted++;
  }

  // Capital: rooftop solar arrays
  const panelMat = mat(0x1c3552, { roughness: 0.25, metalness: 0.7 }), legMat = mat(0x9aa3a8);
  const array = (cx, cy, cz, cols, rows, th) => {
    let i = 0;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const g = new THREE.Group();
      const p = mesh(new THREE.BoxGeometry(0.82, 0.05, 0.52), panelMat, 0, 0.28, 0); p.rotation.x = -0.45; g.add(p);
      g.add(mesh(new THREE.BoxGeometry(0.05, 0.3, 0.05), legMat, 0, 0.15, 0.12));
      g.position.set(cx + (c - (cols - 1) / 2) * 0.95, cy, cz + (r - (rows - 1) / 2) * 0.75);
      unit(g, th + i++ * 0.007, 1);
    }
  };
  array(-3.4, 2.6, -2.8, 4, 3, 0.6);
  array(-3.9, 1.8, 3.4, 3, 2, 0.68);

  // Recharge pond + reed bed
  const water = new THREE.Mesh(new THREE.CircleGeometry(1.9, 24), new THREE.MeshStandardMaterial({ color: 0x3f86c6, roughness: 0.08, metalness: 0.3, transparent: true, opacity: 0.92 }));
  water.rotation.x = -Math.PI / 2; water.position.set(5, 0.05, 2.2); water.receiveShadow = true;
  unit(water, 0.8);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    unit(mesh(new THREE.ConeGeometry(0.07, 0.6 + rand() * 0.5, 4), leaf[2], 5 + Math.cos(a) * 2.05, 0.35, 2.2 + Math.sin(a) * 2.05), 0.84 + i * 0.006);
  }

  // Monsoon: clouds + rain appear at full ambition
  const cloudMat = new THREE.MeshStandardMaterial({ color: 0xf3f5f7, flatShading: true, roughness: 1, transparent: true, opacity: 0 });
  const clouds = new THREE.Group();
  [[-4, 9, -2], [3, 9.8, 3], [6, 8.6, -5]].forEach(([x, y, z]) => {
    const g = new THREE.Group();
    for (let i = 0; i < 5; i++) g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.5 + rand() * 0.5, 0), cloudMat));
    g.children.forEach((m, i) => m.position.set((i - 2) * 0.55, rand() * 0.35, rand() * 0.5));
    g.position.set(x, y, z); clouds.add(g);
  });
  island.add(clouds);

  const RAIN = innerWidth < 700 ? 500 : 1100;
  const rainPos = new Float32Array(RAIN * 3);
  for (let i = 0; i < RAIN; i++) { const a = rand() * 6.28, r = Math.sqrt(rand()) * 9; rainPos.set([Math.cos(a) * r, rand() * 11, Math.sin(a) * r], i * 3); }
  const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rain = new THREE.Points(rainGeo, new THREE.PointsMaterial({ color: 0xbfe0ff, size: 0.07, transparent: true, opacity: 0, depthWrite: false }));
  island.add(rain);

  // Pollen / fireflies, always drifting
  const FLY = 140, flyPos = new Float32Array(FLY * 3), flySeed = [];
  for (let i = 0; i < FLY; i++) { flySeed.push([rand() * 6.28, 3 + rand() * 9, rand() * 6.28, 0.4 + rand() * 5]); }
  const flyGeo = new THREE.BufferGeometry(); flyGeo.setAttribute('position', new THREE.BufferAttribute(flyPos, 3));
  const flies = new THREE.Points(flyGeo, new THREE.PointsMaterial({ color: 0xffd27a, size: 0.13, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
  island.add(flies);

  // Labels pinned to objects
  const LABELS = [
    { t: 'Recycling & compost', s: 'Swachh Bharat 2.0', p: [-4.4, 1.3, 5.3], th: 0 },
    { t: 'Rainwater tanks', s: 'Jal Shakti Abhiyan', p: [3.6, 5, -3.6], th: 0.26 },
    { t: 'Native grove', s: 'Green India Mission', p: [2.2, 3, 7.2], th: 0.42 },
    { t: 'Rooftop solar', s: 'National Solar Mission', p: [-3.4, 3.4, -2.8], th: 0.6 },
    { t: 'Recharge pond', s: 'Catch the Rain', p: [5, 0.9, 2.2], th: 0.8 },
  ];
  labelsEl.innerHTML = LABELS.map((l) => `<div class="tag"><i></i><span>${l.t}<small>${l.s}</small></span></div>`).join('');
  const tagEls = [...labelsEl.children];

  // Interaction: pointer parallax + drag to spin
  let px = 0, py = 0, spinV = 0, dragging = false, lastX = 0, extraRot = 0;
  addEventListener('pointermove', (e) => { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5; if (dragging) { spinV += (e.clientX - lastX) * 0.0009; lastX = e.clientX; } });
  canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); hero.classList.add('grabbing'); });
  const up = () => { dragging = false; hero.classList.remove('grabbing'); };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);

  let W = 1, H = 1, wide = true;
  const resize = () => {
    W = hero.clientWidth; H = hero.clientHeight; wide = W > 960;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    if (wide) camera.setViewOffset(W, H, -W * 0.24, -H * 0.02, W, H); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(hero); resize();

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hero);

  const v3 = new THREE.Vector3();
  const t0 = performance.now();
  let rise = reduced ? 0 : -22, riseV = 0, yaw = 0.7, cam = { r: 0, y: 0 };

  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    const time = (now - t0) / 1000;
    const t = +amb.value / 100;
    const scroll = Math.min(1, Math.max(0, scrollY / H));

    // intro rise with spring
    riseV = riseV * 0.86 + (0 - rise) * 0.035; rise += riseV;
    island.position.y = rise + (reduced ? 0 : Math.sin(time * 0.8) * 0.18) - scroll * 3;

    if (!reduced) { spinV *= 0.94; extraRot += spinV + 0.0016; }
    yaw += (px * 0.35 - yaw + 0.7) * 0.04;
    island.rotation.y = extraRot + yaw - 0.7 + scroll * 1.4;
    island.rotation.x = py * 0.06 + scroll * 0.25;

    const dist = (wide ? 50 : 60) + scroll * 14;
    camera.position.set(Math.sin(0.78) * dist, 18 + scroll * 6, Math.cos(0.78) * dist);
    camera.lookAt(0, wide ? 0.6 : 2.4, 0);

    // growth springs
    for (const u of units) {
      const d = u.userData;
      const delay = reduced ? 0 : 0.5 + d.th * 1.4;
      const target = t >= d.th && time > delay ? 1 : 0;
      if (reduced) d.s = target; else { d.v = d.v * 0.74 + (target - d.s) * 0.14; d.s += d.v; }
      const s = Math.max(1e-4, d.s);
      u.scale.set(d.base.x * s, d.base.y * s, d.base.z * s);
      if (d.spin) u.rotation.y = d.ry + (1 - Math.min(1, d.s)) * 3;
      u.visible = d.s > 0.002;
    }

    // monsoon
    const wet = THREE.MathUtils.smoothstep(t, 0.78, 0.96);
    rain.material.opacity = wet * 0.8;
    cloudMat.opacity = Math.min(0.95, wet * 1.2);
    cloudMat.color.setHSL(0.58, 0.12, 0.95 - wet * 0.22);
    clouds.position.x = Math.sin(time * 0.15) * 1.5;
    if (wet > 0.01) {
      const a = rainGeo.attributes.position;
      for (let i = 0; i < RAIN; i++) { let y = a.getY(i) - 0.22; if (y < 0) y = 10 + Math.random(); a.setY(i, y); }
      a.needsUpdate = true;
    }
    rain.visible = wet > 0.01;

    // fireflies
    const fa = flyGeo.attributes.position;
    for (let i = 0; i < FLY; i++) {
      const [a, r, ph, h] = flySeed[i], ang = a + time * 0.05 * (i % 2 ? 1 : -1);
      fa.setXYZ(i, Math.cos(ang) * r, h + Math.sin(time * 0.7 + ph) * 0.5, Math.sin(ang) * r);
    }
    fa.needsUpdate = true;
    flies.material.opacity = 0.35 + t * 0.6;

    for (const r of rocks) { const d = r.userData; const a = d.a + time * d.sp * 0.3; r.position.set(Math.cos(a) * d.rad, d.y + Math.sin(time + d.a) * 0.4, Math.sin(a) * d.rad); r.rotation.x = time * d.sp; r.rotation.z = time * d.sp * 0.7; }

    renderer.render(scene, camera);

    // project labels
    LABELS.forEach((l, i) => {
      v3.set(...l.p); island.localToWorld(v3); v3.project(camera);
      const el = tagEls[i], on = t >= l.th && time > 1.2 + l.th;
      el.style.transform = `translate(${(v3.x * 0.5 + 0.5) * W}px, ${(-v3.y * 0.5 + 0.5) * H}px)`;
      el.classList.toggle('on', on && v3.z < 1);
    });
  }
  requestAnimationFrame(frame);
}
