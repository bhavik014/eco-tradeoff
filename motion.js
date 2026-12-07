// Motion layer: smooth scroll, 3D letter reveals, scroll-scrubbed scenes, tilt + magnetic UI.
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('motion') || !window.gsap || !window.ScrollTrigger) { root.classList.remove('motion'); return; }
  window.__motionReady = true;
  gsap.registerPlugin(ScrollTrigger);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fine = matchMedia('(pointer: fine)').matches;

  /* Smooth scroll */
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      const id = a.getAttribute('href'), el = id === '#top' ? 0 : document.querySelector(id);
      if (el === null) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -70, duration: 1.5 });
    });
  }

  /* Progress rail */
  gsap.to('#progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  /* Split helpers (visual copies are aria-hidden; headings keep their text via aria-label) */
  const splitChars = (el) => {
    el.innerHTML = el.textContent.split(' ').map((w) => `<span class="wd">${[...w].map((c) => `<span class="ch">${c}</span>`).join('')}</span>`).join(' ');
    return $$('.ch', el);
  };
  const splitWords = (el) => {
    el.setAttribute('aria-label', el.textContent);
    el.innerHTML = el.textContent.split(' ').map((w) => `<span class="w" aria-hidden="true"><span>${w}</span></span>`).join(' ');
    return $$('.w > span', el);
  };

  /* Hero intro: letters flip up in 3D */
  const chars = $$('.hero-title .line > span').flatMap(splitChars);
  gsap.set(['.hero-title', '.kicker', '.envelope'], { visibility: 'visible' });
  const intro = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 });
  intro.from(chars, { yPercent: 115, rotateX: -95, opacity: 0, transformOrigin: '50% 100% -40px', stagger: 0.022, duration: 1.3 })
    .from('.kicker', { y: 24, opacity: 0, duration: 1 }, 0.2)
    .from('.envelope', { y: 60, rotateX: 28, opacity: 0, transformPerspective: 1200, transformOrigin: '50% 100%', duration: 1.4 }, 0.55)
    .from('.bar', { yPercent: -100, opacity: 0, duration: 1 }, 0.3);

  /* Hero exits: copy drifts up and tilts away as you scroll */
  gsap.to('.hero-inner', { yPercent: -18, rotateX: 14, opacity: 0.2, transformPerspective: 1400, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* Headings: words fold in */
  $$('.section-head h2, .idea-lead h2, .logic-copy h2, .close h2').forEach((h) => {
    gsap.from(splitWords(h), { yPercent: 110, rotateX: -80, opacity: 0, transformOrigin: '50% 100%', stagger: 0.06, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 86%' } });
  });
  $$('.section-head p, .idea-lead p, .logic-copy p, .close p, .close .btn').forEach((p) => gsap.from(p, { y: 30, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 90%' } }));

  /* Principles swing in like pages */
  gsap.from('.principle', { rotateY: -38, x: -50, opacity: 0, transformPerspective: 900, transformOrigin: '0% 50%', stagger: 0.14, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.principles', start: 'top 80%' } });

  /* Missions */
  gsap.from('.mission-tab', { x: -40, opacity: 0, stagger: 0.06, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.mission-index', start: 'top 82%' } });
  gsap.from('.mission-stage', { rotateY: 24, rotateX: 8, z: -200, opacity: 0, transformPerspective: 1400, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.mission-stage', start: 'top 82%' } });

  /* SDG cards fan in, images parallax */
  gsap.from('.sdg', { y: 140, rotateX: 40, rotateZ: (i) => (i - 1) * 7, opacity: 0, transformPerspective: 1200, transformOrigin: '50% 100%', stagger: 0.14, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.sdgs', start: 'top 85%' } });
  $$('.sdg img').forEach((img) => gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));

  /* Assistant panels rise in 3D */
  gsap.from(['.brief', '.shortlist'], { y: 90, rotateX: 16, opacity: 0, transformPerspective: 1400, transformOrigin: '50% 100%', stagger: 0.15, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.assist-grid', start: 'top 82%' } });

  /* Optimiser: dark slab opens up */
  gsap.fromTo('.optimiser', { clipPath: 'inset(7% 5% 0% 5% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '.optimiser', start: 'top bottom', end: 'top 25%', scrub: true } });
  gsap.from(['.opt-controls', '.best', '.view-toggle', '.plot3d'], { y: 70, rotateX: 12, opacity: 0, transformPerspective: 1400, stagger: 0.1, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.opt-grid', start: 'top 80%' } });

  /* Formula lines type in */
  gsap.from('.formula p', { x: 40, rotateY: -30, opacity: 0, transformPerspective: 800, stagger: 0.12, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.formula', start: 'top 80%' } });

  /* Close: headline scrubs from a tilted plane to upright */
  gsap.fromTo('.close h2', { rotateX: 55, scale: 0.86, transformPerspective: 1000, transformOrigin: '50% 100%' }, { rotateX: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.close', start: 'top bottom', end: 'top 30%', scrub: true } });

  if (!fine) return;

  /* Tilt + glare on cards */
  const tilt = (el, max = 8) => {
    const rx = gsap.quickTo(el, 'rotateX', { duration: 0.6, ease: 'power3' }), ry = gsap.quickTo(el, 'rotateY', { duration: 0.6, ease: 'power3' });
    gsap.set(el, { transformPerspective: 1100 });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      rx((0.5 - y) * max); ry((x - 0.5) * max);
      el.style.setProperty('--gx', x * 100 + '%'); el.style.setProperty('--gy', y * 100 + '%');
    });
    el.addEventListener('pointerleave', () => { rx(0); ry(0); });
  };
  $$('.sdg').forEach((el) => tilt(el, 12));
  tilt(document.querySelector('.mission-stage'), 5);
  tilt(document.querySelector('.formula'), 10);
  tilt(document.querySelector('.best'), 4);

  /* Magnetic buttons */
  $$('.btn').forEach((b) => {
    const mx = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3' }), my = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3' });
    b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * 0.25); my((e.clientY - r.top - r.height / 2) * 0.35); });
    b.addEventListener('pointerleave', () => { mx(0); my(0); });
  });

  /* Cursor spotlight in the dark optimiser */
  const opt = document.querySelector('.optimiser');
  opt.addEventListener('pointermove', (e) => { const r = opt.getBoundingClientRect(); opt.style.setProperty('--mx', e.clientX - r.left + 'px'); opt.style.setProperty('--my', e.clientY - r.top + 'px'); });
})();
