// @ts-nocheck
// Motion layer for the site (vanilla JS, one requestAnimationFrame loop).
// A page root opts in with <div class="lg-motion" data-motion> and then marks
// elements up with data attributes; every feature is optional:
//
//   .m-bg > i                     pointer/scroll-reactive backdrop orbs
//   .m-ch / [data-intro]          intro sequence (CSS, triggered by .is-live)
//   [data-reveal]                 heading revealed word by word
//   [data-rise]                   element rises in when it enters the viewport
//   [data-tilt]                   3D tilt under the pointer (--rx/--ry/--gx/--gy)
//   [data-magnetic]               element leans toward the pointer (--tx/--ty)
//   [data-pop="group"]            click plays a quick effect (ripple, droplets, jelly, shine), a new one each
//                                 click; the others in the same group join in
//   [data-m-name]                 hero title that recedes and blurs on scroll
//   [data-m-portrait]             element that parallaxes with scroll + pointer
//   [data-m-work] + track/progress/count   scroll-pinned horizontal reel (a hand-scrolled row on touch)
//   [data-m-scrolltext]           paragraph that lights up word by word
//   [data-m-timeline] + [data-m-line]      line that draws with scroll
//   [data-m-marquee]              marquee driven by scroll velocity
//   [data-m-nav] + .m-pill        pill that slides to the section in view

import { lerp, clamp, reducedMotion } from './util';

const ORB = [[-30, -24], [28, -10], [-8, 30], [30, 26]];

export function mountMotion(root) {
  const reduce = reducedMotion();
  const one = (s) => root.querySelector(s);
  const all = (s) => [...root.querySelectorAll(s)];

  // Most of what the frame loop writes is the same as the frame before, and to
  // the browser a repeated write is still a change to check. `put` remembers the
  // last value it wrote to each element and writes only when it differs.
  // `prop` is a style property, a --custom-property, or 'text' for the text.
  const written = new WeakMap();
  function put(el, prop, value) {
    let w = written.get(el);
    if (!w) written.set(el, (w = {}));
    if (w[prop] === value) return;
    w[prop] = value;
    if (prop === 'text') el.textContent = value;
    else if (prop.startsWith('--')) el.style.setProperty(prop, value);
    else el.style[prop] = value;
  }

  // --- Work reel. With a mouse or trackpad it is pinned and driven by vertical
  // scroll (in the frame loop below). On a touch screen and with reduced motion it
  // is a row that scrolls sideways by hand: the same two conditions as the `byhand:`
  // variant in liquid-glass.css, which lays the row out.
  const byHand = reduce || matchMedia('(hover: none) and (pointer: coarse)').matches;
  const track = one('[data-m-track]');
  const progress = one('[data-m-progress]');
  const count = one('[data-m-count]');
  const cards = track ? track.children.length : 0;
  /** Show how far through the reel we are: p runs from 0 (first card) to 1 (last). */
  function showReel(p) {
    if (progress) put(progress, 'transform', `scaleX(${p})`);
    if (count) put(count, 'text', String(Math.min(cards, Math.round(p * (cards - 1)) + 1)).padStart(2, '0'));
  }

  if (track && byHand) {
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth;
      showReel(max > 0 ? clamp(track.scrollLeft / max) : 0);
    };
    track.addEventListener('scroll', sync, { passive: true });
    sync();
  }

  if (reduce) {
    root.classList.add('is-static', 'is-live');
    return;
  }

  // --- Split headings into masked words, paragraphs into scroll-lit words
  all('[data-reveal]').forEach((h) => {
    const words = h.textContent.trim().split(/\s+/);
    h.textContent = '';
    words.forEach((w, i) => {
      // A real space between the masks, so the heading still reads as separate words
      if (i) h.appendChild(document.createTextNode(' '));
      const mask = document.createElement('span');
      mask.className = 'm-w';
      const inner = document.createElement('span');
      inner.style.setProperty('--i', String(i));
      inner.textContent = w;
      mask.appendChild(inner);
      h.appendChild(mask);
    });
  });
  const scrollTexts = all('[data-m-scrolltext]').map((el) => {
    const words = el.textContent.trim().split(/\s+/).map((w) => {
      const s = document.createElement('span');
      s.textContent = w + ' ';
      return s;
    });
    el.textContent = '';
    words.forEach((s) => el.appendChild(s));
    return { el, words };
  });

  // --- Reveal on entering the viewport
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  all('[data-reveal], [data-rise]').forEach((el) => io.observe(el));

  // --- 3D tilt + glare position
  all('[data-tilt]').forEach((el) => {
    const max = Number(el.dataset.tilt) || 12;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', x * max + 'deg');
      el.style.setProperty('--rx', -y * max + 'deg');
      el.style.setProperty('--gx', (x + 0.5) * 100 + '%');
      el.style.setProperty('--gy', (y + 0.5) * 100 + '%');
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });

  // --- Magnetic buttons
  all('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--tx', (e.clientX - (r.left + r.width / 2)) * 0.3 + 'px');
      el.style.setProperty('--ty', (e.clientY - (r.top + r.height / 2)) * 0.4 + 'px');
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--tx', '0px');
      el.style.setProperty('--ty', '0px');
    });
  });

  // --- Pop: clicking a [data-pop] element plays a quick effect, and every
  // click moves on to the next one. Elements that share a data-pop value are a
  // group with its own turn; the rest of the group joins in.
  const glide = 'cubic-bezier(0.2, 0.9, 0.2, 1)';
  const flash = 'rgb(255 255 255 / 0.34)';
  const REACH = 520; // how far an effect travels through the group, px
  const groups = new Map(); // data-pop value -> { els, turn }
  all('[data-pop]').forEach((el) => {
    const g = groups.get(el.dataset.pop) || { els: [], turn: 0 };
    g.els.push(el);
    groups.set(el.dataset.pop, g);
  });
  // Runs fn(el, distance, ux, uy) for the rest of the group within reach of (x, y)
  const others = (hit, els, x, y, fn) => els.forEach((el) => {
    if (el === hit) return;
    const r = el.getBoundingClientRect();
    const dx = r.left + r.width / 2 - x, dy = r.top + r.height / 2 - y;
    const d = Math.hypot(dx, dy) || 1;
    if (d <= REACH) fn(el, d, dx / d, dy / d);
  });
  // A short-lived decoration at a point on screen, or inside an element
  const spawn = (cls, parent, x, y) => {
    const el = document.createElement('i');
    el.className = cls;
    if (x !== undefined) { el.style.left = `${x}px`; el.style.top = `${y}px`; }
    parent.appendChild(el);
    return el;
  };
  const once = (el, frames, opts) => {
    const done = () => el.remove();
    el.animate(frames, opts).finished.then(done, done);
  };

  // Each effect gets: the clicked element, its group, the click point, and `k`,
  // how far the element may stretch (small for big things like the photo).
  const EFFECTS = [
    // Ripple: it squeezes and springs back, a ring spreads, the group is pushed outward
    (hit, els, x, y, k) => {
      hit.animate(
        [{ scale: 1 }, { scale: 1 - k * 0.6, backgroundColor: flash, offset: 0.2 }, { scale: 1 + k * 0.5, offset: 0.55 }, { scale: 1 }],
        { duration: 520, easing: glide },
      );
      once(spawn('m-ring', root, x, y), [{ scale: 0.35, opacity: 0.9 }, { scale: 3.4, opacity: 0 }], { duration: 620, easing: glide });
      others(hit, els, x, y, (el, d, ux, uy) => {
        const push = 14 * (1 - d / REACH); // nearer ones are pushed further
        el.animate(
          [{ translate: '0px 0px' }, { translate: `${ux * push}px ${uy * push}px`, offset: 0.3 }, { translate: '0px 0px' }],
          { duration: 560, delay: d * 0.85, easing: glide },
        );
      });
    },
    // Droplets: beads of glass burst from the click, arc out and fall
    (hit, els, x, y, k) => {
      hit.animate([{ scale: 1 }, { scale: 1 + k * 0.45, backgroundColor: flash, offset: 0.3 }, { scale: 1 }], { duration: 420, easing: glide });
      const count = 12;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
        const speed = 70 + Math.random() * 90;
        const vx = Math.cos(angle) * speed, vy = Math.sin(angle) * speed - 60; // thrown up a little
        const fall = 150 + Math.random() * 80;
        const at = (t) => `${vx * t}px ${vy * t + fall * t * t}px`;
        const drop = spawn('m-drop', root, x, y);
        drop.style.width = drop.style.height = `${5 + Math.random() * 8}px`;
        once(
          drop,
          [
            { translate: at(0), opacity: 1 },
            { translate: at(0.25) },
            { translate: at(0.5), opacity: 1 },
            { translate: at(0.75) },
            { translate: at(1), opacity: 0, scale: 0.4 },
          ],
          { duration: 700 + Math.random() * 250 },
        );
      }
    },
    // Jelly: it wobbles like jelly, and the group hops in a wave away from it
    (hit, els, x, y, k) => {
      hit.animate(
        [
          { scale: '1 1' },
          { scale: `${1 + k} ${1 - k}`, offset: 0.2 },
          { scale: `${1 - k * 0.6} ${1 + k * 0.6}`, offset: 0.45 },
          { scale: `${1 + k * 0.3} ${1 - k * 0.3}`, offset: 0.7 },
          { scale: '1 1' },
        ],
        { duration: 640, easing: 'ease-out' },
      );
      others(hit, els, x, y, (el, d) => {
        const lift = 3 + 11 * (1 - d / REACH);
        el.animate(
          [{ translate: '0px 0px' }, { translate: `0px ${-lift}px`, offset: 0.4 }, { translate: '0px 0px' }],
          { duration: 460, delay: d * 0.9, easing: glide },
        );
      });
    },
    // Shine: a band of light sweeps across it, then across the group, left to right
    (hit, els, x, y, k) => {
      const sweep = (el, delay) =>
        once(spawn('m-sheen', el), [{ backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0' }], {
          duration: 620, delay, easing: 'ease-in-out', fill: 'backwards',
        });
      hit.animate([{ scale: 1 }, { scale: 1 + k * 0.35, offset: 0.4 }, { scale: 1 }], { duration: 620, easing: glide });
      sweep(hit, 0);
      const from = hit.getBoundingClientRect().left;
      others(hit, els, x, y, (el) => sweep(el, 90 + Math.abs(el.getBoundingClientRect().left - from) * 0.7));
    },
  ];

  root.addEventListener('click', (e) => {
    const hit = e.target.closest && e.target.closest('[data-pop]');
    if (!hit) return;
    const group = groups.get(hit.dataset.pop);
    if (!group) return;
    const box = hit.getBoundingClientRect();
    // A click without a position (keyboard, script) starts from the element's centre
    const x = e.detail ? e.clientX : box.left + box.width / 2;
    const y = e.detail ? e.clientY : box.top + box.height / 2;
    const k = Math.min(0.16, 20 / Math.max(box.width, box.height));
    EFFECTS[group.turn++ % EFFECTS.length](hit, group.els, x, y, k);
  });

  // --- Pointer state (backdrop parallax). The pointer itself is scripts/pointer.ts.
  let px = 0, py = 0, sx = 0, sy = 0;
  window.addEventListener('pointermove', (e) => {
    px = (e.clientX / innerWidth) * 2 - 1;
    py = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });

  // --- Per-frame, scroll-linked animation
  const bg = one('.m-bg');
  const orbs = all('.m-bg i');
  const name = one('[data-m-name]');
  const portrait = one('[data-m-portrait]');
  const work = one('[data-m-work]');
  const timelines = all('[data-m-timeline]').map((el) => ({ el, line: el.querySelector('[data-m-line]') }));
  const marquee = one('[data-m-marquee]');
  const nav = one('[data-m-nav]');
  const pill = nav && nav.querySelector('.m-pill');
  const links = nav
    ? [...nav.querySelectorAll('a[href^="#"]')]
        .map((a) => ({ a, sec: root.querySelector(a.getAttribute('href')) }))
        .filter((l) => l.sec)
    : [];
  let lastY = scrollY, vel = 0, mx = 0;
  const t0 = performance.now();

  function frame(now) {
    requestAnimationFrame(frame);
    const t = (now - t0) / 1000;

    // 1. Measure. Every question about the layout is asked here, before anything
    // is written, so the browser lays the page out once a frame, not again after
    // each write below.
    const vh = innerHeight;
    const y = scrollY;
    const doc = document.documentElement.scrollHeight - vh;
    const reel = work && track && !byHand;
    const wr = reel ? work.getBoundingClientRect() : null;
    const travel = reel ? Math.max(0, track.scrollWidth - innerWidth) : 0;
    for (const st of scrollTexts) st.r = st.el.getBoundingClientRect();
    for (const tl of timelines) if (tl.line) tl.r = tl.el.getBoundingClientRect();
    const half = marquee ? marquee.scrollWidth / 2 : 0;
    let active = null;
    if (pill) {
      for (const l of links) {
        const r = l.sec.getBoundingClientRect();
        if (r.top < vh * 0.45 && r.bottom > vh * 0.2) active = l.a;
      }
    }
    const pillW = active ? active.offsetWidth : 0;
    const pillX = active ? active.offsetLeft : 0;

    // 2. Write.
    vel = lerp(vel, y - lastY, 0.15);
    lastY = y;
    sx = lerp(sx, px, 0.06);
    sy = lerp(sy, py, 0.06);

    // Backdrop: orbs drift, lean toward the pointer, and shift hue down the page
    const sp = doc > 0 ? y / doc : 0;
    if (bg) put(bg, '--m-hue', (sp * 70).toFixed(1));
    orbs.forEach((o, i) => {
      const base = ORB[i % ORB.length];
      const depth = (i + 1) * 0.6;
      const ox = base[0] + Math.sin(t * 0.12 * (i + 1) + i * 2) * 16 + sx * depth * 9;
      const oy = base[1] + Math.cos(t * 0.1 * (i + 1) + i) * 12 + sy * depth * 9 + sp * 30 * (i % 2 ? 1 : -1);
      o.style.transform = `translate3d(${ox}vw, ${oy}vh, 0) scale(${1 + Math.sin(t * 0.2 + i) * 0.12})`;
    });

    // Hero: the title recedes and blurs away; the portrait drifts at its own speed
    const hp = clamp(y / vh);
    if (name) {
      put(name, 'transform', `translate3d(0, ${-hp * 90}px, 0) scale(${1 - hp * 0.12})`);
      put(name, 'opacity', String(clamp(1 - hp * 1.15)));
      put(name, 'filter', hp > 0.01 ? `blur(${hp * 14}px)` : '');
    }
    if (portrait) put(portrait, 'translate', `${sx * -16}px ${hp * 150 + sy * -12}px`);

    // Work: vertical scroll → horizontal travel, with a little velocity lean
    if (reel) {
      const wp = clamp(-wr.top / Math.max(1, wr.height - vh));
      put(track, 'transform', `translate3d(${-wp * travel}px, 0, 0) skewX(${clamp(vel * -0.05, -4, 4)}deg)`);
      showReel(wp);
    }

    // Paragraphs light up word by word as they cross the viewport
    for (const st of scrollTexts) {
      const r = st.r;
      if (r.bottom < -vh || r.top > vh * 2) continue;
      const p = clamp((vh * 0.8 - r.top) / (r.height + vh * 0.35));
      if (p === st.p) continue; // same place as last frame: every word already has its value
      st.p = p;
      for (let i = 0; i < st.words.length; i++) {
        put(st.words[i], 'opacity', (0.16 + 0.84 * clamp(p * st.words.length - i)).toFixed(2));
      }
    }

    // Timeline lines draw themselves
    for (const tl of timelines) {
      if (tl.line) put(tl.line, 'transform', `scaleY(${clamp((vh * 0.75 - tl.r.top) / tl.r.height)})`);
    }

    // Marquee speeds up and skews with scroll velocity
    if (marquee) {
      mx -= 1.7 + Math.abs(vel) * 0.35; // 1.7 = resting drift, px per frame
      if (half > 0 && -mx > half) mx += half;
      marquee.style.transform = `translate3d(${mx}px, 0, 0) skewX(${clamp(vel * -0.25, -12, 12)}deg)`;
    }

    // Nav pill slides to the section in view
    if (pill) {
      if (!active) {
        put(pill, 'opacity', '0');
      } else {
        put(pill, 'opacity', '1');
        put(pill, 'height', '100%');
        put(pill, 'width', pillW + 'px');
        put(pill, 'transform', `translateX(${pillX}px)`);
      }
    }
  }
  requestAnimationFrame(frame);

  // Kick off the intro one frame later so the starting state paints first
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-live')));
}
