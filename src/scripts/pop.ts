// Pop: clicking a [data-pop] element plays a quick effect, and every click
// moves on to the next one (ripple, droplets, jelly, shine). Elements that
// share a data-pop value are a group with its own turn; the rest of the group
// joins in. The short-lived pieces (.m-ring, .m-drop, .m-sheen) are drawn in
// styles/liquid-glass.css.

const GLIDE = 'cubic-bezier(0.2, 0.9, 0.2, 1)'; // --ease-glide
const FLASH = 'rgb(255 255 255 / 0.34)';
const REACH = 520; // how far an effect travels through the group, px

/** Gets the clicked element, its group, the click point, and `k`: how far the
    element may stretch (small for big things like the photo). */
type Effect = (hit: HTMLElement, els: HTMLElement[], x: number, y: number, k: number) => void;

export function mountPop(root: HTMLElement) {
  const groups = new Map<string, { els: HTMLElement[]; turn: number }>(); // data-pop value -> its elements
  root.querySelectorAll<HTMLElement>('[data-pop]').forEach((el) => {
    const key = el.dataset.pop ?? '';
    const g = groups.get(key) ?? { els: [], turn: 0 };
    g.els.push(el);
    groups.set(key, g);
  });

  // Runs fn(el, distance, ux, uy) for the rest of the group within reach of (x, y)
  const others = (hit: HTMLElement, els: HTMLElement[], x: number, y: number, fn: (el: HTMLElement, d: number, ux: number, uy: number) => void) =>
    els.forEach((el) => {
      if (el === hit) return;
      const r = el.getBoundingClientRect();
      const dx = r.left + r.width / 2 - x, dy = r.top + r.height / 2 - y;
      const d = Math.hypot(dx, dy) || 1;
      if (d <= REACH) fn(el, d, dx / d, dy / d);
    });
  // A short-lived decoration at a point on screen, or inside an element
  const spawn = (cls: string, parent: HTMLElement, x?: number, y?: number) => {
    const el = document.createElement('i');
    el.className = cls;
    if (x !== undefined) { el.style.left = `${x}px`; el.style.top = `${y}px`; }
    parent.appendChild(el);
    return el;
  };
  const once = (el: HTMLElement, frames: Keyframe[], opts: KeyframeAnimationOptions) => {
    const done = () => el.remove();
    el.animate(frames, opts).finished.then(done, done);
  };

  const EFFECTS: Effect[] = [
    // Ripple: it squeezes and springs back, a ring spreads, the group is pushed outward
    (hit, els, x, y, k) => {
      hit.animate(
        [{ scale: 1 }, { scale: 1 - k * 0.6, backgroundColor: FLASH, offset: 0.2 }, { scale: 1 + k * 0.5, offset: 0.55 }, { scale: 1 }],
        { duration: 520, easing: GLIDE },
      );
      once(spawn('m-ring', root, x, y), [{ scale: 0.35, opacity: 0.9 }, { scale: 3.4, opacity: 0 }], { duration: 620, easing: GLIDE });
      others(hit, els, x, y, (el, d, ux, uy) => {
        const push = 14 * (1 - d / REACH); // nearer ones are pushed further
        el.animate(
          [{ translate: '0px 0px' }, { translate: `${ux * push}px ${uy * push}px`, offset: 0.3 }, { translate: '0px 0px' }],
          { duration: 560, delay: d * 0.85, easing: GLIDE },
        );
      });
    },
    // Droplets: beads of glass burst from the click, arc out and fall
    (hit, _els, x, y, k) => {
      hit.animate([{ scale: 1 }, { scale: 1 + k * 0.45, backgroundColor: FLASH, offset: 0.3 }, { scale: 1 }], { duration: 420, easing: GLIDE });
      const count = 12;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
        const speed = 70 + Math.random() * 90;
        const vx = Math.cos(angle) * speed, vy = Math.sin(angle) * speed - 60; // thrown up a little
        const fall = 150 + Math.random() * 80;
        const at = (t: number) => `${vx * t}px ${vy * t + fall * t * t}px`;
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
          { duration: 460, delay: d * 0.9, easing: GLIDE },
        );
      });
    },
    // Shine: a band of light sweeps across it, then across the group, left to right
    (hit, els, x, y, k) => {
      const sweep = (el: HTMLElement, delay: number) =>
        once(spawn('m-sheen', el), [{ backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0' }], {
          duration: 620, delay, easing: 'ease-in-out', fill: 'backwards',
        });
      hit.animate([{ scale: 1 }, { scale: 1 + k * 0.35, offset: 0.4 }, { scale: 1 }], { duration: 620, easing: GLIDE });
      sweep(hit, 0);
      const from = hit.getBoundingClientRect().left;
      others(hit, els, x, y, (el) => sweep(el, 90 + Math.abs(el.getBoundingClientRect().left - from) * 0.7));
    },
  ];

  root.addEventListener('click', (e) => {
    const hit = (e.target as Element).closest<HTMLElement>('[data-pop]');
    const group = hit && groups.get(hit.dataset.pop ?? '');
    if (!hit || !group) return;
    const box = hit.getBoundingClientRect();
    // A click without a position (keyboard, script) starts from the element's centre
    const x = e.detail ? e.clientX : box.left + box.width / 2;
    const y = e.detail ? e.clientY : box.top + box.height / 2;
    const k = Math.min(0.16, 20 / Math.max(box.width, box.height));
    EFFECTS[group.turn++ % EFFECTS.length](hit, group.els, x, y, k);
  });
}
