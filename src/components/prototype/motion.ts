// @ts-nocheck
// PROTOTYPE — THROWAWAY. Shared motion layer for every variant.
// A variant opts in with <div class="lg-motion" data-motion> and then marks
// elements up with data attributes; every feature is optional:
//
//   .m-bg > i                     pointer/scroll-reactive backdrop orbs
//   .m-cursor > span              glass lens cursor ([data-cursor="Label"] shows a label)
//   .m-ch / [data-intro]          intro sequence (CSS, triggered by .is-live)
//   [data-reveal]                 heading revealed word by word
//   [data-rise]                   element rises in when it enters the viewport
//   [data-tilt]                   3D tilt under the pointer (--rx/--ry/--gx/--gy)
//   [data-magnetic]               element leans toward the pointer (--tx/--ty)
//   [data-m-name]                 hero title that recedes and blurs on scroll
//   [data-m-portrait]             element that parallaxes with scroll + pointer
//   [data-m-work] + track/progress/count   scroll-pinned horizontal reel
//   [data-m-scrolltext]           paragraph that lights up word by word
//   [data-m-timeline] + [data-m-line]      line that draws with scroll
//   [data-m-marquee]              marquee driven by scroll velocity
//   [data-m-nav="x|y"] + .m-pill  pill that slides to the section in view

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const ORB = [[-30, -24], [28, -10], [-8, 30], [30, 26]];

export function mountMotion(root) {
  const pane = root.closest('[data-proto]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const one = (s) => root.querySelector(s);
  const all = (s) => [...root.querySelectorAll(s)];
  const visible = () => !pane || !pane.hidden;
  let started = false;

  function start() {
    if (started || !visible()) return;
    started = true;

    if (reduce) {
      root.classList.add('is-static', 'is-live');
      return;
    }

    // --- Split headings into masked words, paragraphs into scroll-lit words
    all('[data-reveal]').forEach((h) => {
      const words = h.textContent.trim().split(/\s+/);
      h.textContent = '';
      words.forEach((w, i) => {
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

    // --- Pointer state (backdrop parallax + lens cursor)
    const cursor = one('.m-cursor');
    const cursorLabel = cursor && cursor.querySelector('span');
    let px = 0, py = 0, sx = 0, sy = 0;
    let tcx = innerWidth / 2, tcy = innerHeight / 2, cx = tcx, cy = tcy;
    window.addEventListener('pointermove', (e) => {
      if (!visible()) return;
      px = (e.clientX / innerWidth) * 2 - 1;
      py = (e.clientY / innerHeight) * 2 - 1;
      tcx = e.clientX;
      tcy = e.clientY;
      if (!cursor) return;
      const inside = root.contains(e.target);
      const labelled = inside && e.target.closest('[data-cursor]');
      const link = inside && e.target.closest('a, button');
      cursor.classList.toggle('is-on', inside);
      cursor.classList.toggle('is-label', !!labelled);
      cursor.classList.toggle('is-hover', !labelled && !!link);
      if (labelled) cursorLabel.textContent = labelled.dataset.cursor;
    }, { passive: true });

    // --- Per-frame, scroll-linked animation
    const bg = one('.m-bg');
    const orbs = all('.m-bg i');
    const name = one('[data-m-name]');
    const portrait = one('[data-m-portrait]');
    const work = one('[data-m-work]');
    const track = one('[data-m-track]');
    const progress = one('[data-m-progress]');
    const count = one('[data-m-count]');
    const cards = track ? track.children.length : 0;
    const timelines = all('[data-m-timeline]').map((el) => ({ el, line: el.querySelector('[data-m-line]') }));
    const marquee = one('[data-m-marquee]');
    const nav = one('[data-m-nav]');
    const pill = nav && nav.querySelector('.m-pill');
    const axis = nav ? nav.dataset.mNav || 'x' : 'x';
    const links = nav
      ? [...nav.querySelectorAll('a[href^="#"]')]
          .map((a) => ({ a, sec: root.querySelector(a.getAttribute('href')) }))
          .filter((l) => l.sec)
      : [];
    let lastY = scrollY, vel = 0, mx = 0;
    const t0 = performance.now();

    function frame(now) {
      requestAnimationFrame(frame);
      if (!visible()) return;
      const t = (now - t0) / 1000;
      const vh = innerHeight;
      const y = scrollY;
      vel = lerp(vel, y - lastY, 0.15);
      lastY = y;
      sx = lerp(sx, px, 0.06);
      sy = lerp(sy, py, 0.06);

      // Backdrop: orbs drift, lean toward the pointer, and shift hue down the page
      const doc = document.documentElement.scrollHeight - vh;
      const sp = doc > 0 ? y / doc : 0;
      if (bg) bg.style.setProperty('--m-hue', (sp * 70).toFixed(1));
      orbs.forEach((o, i) => {
        const base = ORB[i % ORB.length];
        const depth = (i + 1) * 0.6;
        const ox = base[0] + Math.sin(t * 0.12 * (i + 1) + i * 2) * 16 + sx * depth * 9;
        const oy = base[1] + Math.cos(t * 0.1 * (i + 1) + i) * 12 + sy * depth * 9 + sp * 30 * (i % 2 ? 1 : -1);
        o.style.transform = `translate3d(${ox}vw, ${oy}vh, 0) scale(${1 + Math.sin(t * 0.2 + i) * 0.12})`;
      });

      // Lens cursor trails the pointer
      if (cursor) {
        cx = lerp(cx, tcx, 0.2);
        cy = lerp(cy, tcy, 0.2);
        cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }

      // Hero: the title recedes and blurs away; the portrait drifts at its own speed
      const hp = clamp(y / vh);
      if (name) {
        name.style.transform = `translate3d(0, ${-hp * 90}px, 0) scale(${1 - hp * 0.12})`;
        name.style.opacity = String(clamp(1 - hp * 1.15));
        name.style.filter = hp > 0.01 ? `blur(${hp * 14}px)` : '';
      }
      if (portrait) portrait.style.translate = `${sx * -16}px ${hp * 150 + sy * -12}px`;

      // Work: vertical scroll → horizontal travel, with a little velocity lean
      if (work && track) {
        const wr = work.getBoundingClientRect();
        const wp = clamp(-wr.top / Math.max(1, wr.height - vh));
        const travel = Math.max(0, track.scrollWidth - innerWidth);
        track.style.transform = `translate3d(${-wp * travel}px, 0, 0) skewX(${clamp(vel * -0.05, -4, 4)}deg)`;
        if (progress) progress.style.transform = `scaleX(${wp})`;
        if (count) count.textContent = String(Math.min(cards, Math.round(wp * (cards - 1)) + 1)).padStart(2, '0');
      }

      // Paragraphs light up word by word as they cross the viewport
      for (const st of scrollTexts) {
        const r = st.el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const p = clamp((vh * 0.8 - r.top) / (r.height + vh * 0.35));
        for (let i = 0; i < st.words.length; i++) {
          st.words[i].style.opacity = (0.16 + 0.84 * clamp(p * st.words.length - i)).toFixed(2);
        }
      }

      // Timeline lines draw themselves
      for (const tl of timelines) {
        if (!tl.line) continue;
        const r = tl.el.getBoundingClientRect();
        tl.line.style.transform = `scaleY(${clamp((vh * 0.75 - r.top) / r.height)})`;
      }

      // Marquee speeds up and skews with scroll velocity
      if (marquee) {
        mx -= 1.2 + Math.abs(vel) * 0.35;
        const half = marquee.scrollWidth / 2;
        if (half > 0 && -mx > half) mx += half;
        marquee.style.transform = `translate3d(${mx}px, 0, 0) skewX(${clamp(vel * -0.25, -12, 12)}deg)`;
      }

      // Nav pill slides to the section in view
      if (pill) {
        let active = null;
        for (const l of links) {
          const r = l.sec.getBoundingClientRect();
          if (r.top < vh * 0.45 && r.bottom > vh * 0.2) active = l.a;
        }
        if (!active) {
          pill.style.opacity = '0';
        } else if (axis === 'y') {
          pill.style.opacity = '1';
          pill.style.width = '100%';
          pill.style.height = active.offsetHeight + 'px';
          pill.style.transform = `translateY(${active.offsetTop}px)`;
        } else {
          pill.style.opacity = '1';
          pill.style.height = '100%';
          pill.style.width = active.offsetWidth + 'px';
          pill.style.transform = `translateX(${active.offsetLeft}px)`;
        }
      }
    }
    requestAnimationFrame(frame);

    // Kick off the intro one frame later so the starting state paints first
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-live')));
  }

  document.addEventListener('proto:change', start);
  start();
}
