// The site's pointer: a piece of Liquid Glass that takes the place of the system
// arrow and changes shape with what is under it. Styles: src/styles/pointer.css.
//
//   Empty space, photos, display type   a bead of glass that bends the page behind it
//   Buttons and links                   snaps to the element as a glass frame in its shape
//   Any text                            a thin bar, so the lens never sits on words
//   [data-lens] or [data-lens="64"]     a larger glass circle with a clear centre, even over text
//                                       (the value is its width in px; 50 if left out)
//   [data-cursor="Label"]               a dark pill with that label (↗ if the link leaves the site)
//   The letters of [data-m-name]        an inspection loupe over a blueprint of the letters
//   Mouse button down                   the glass squeezes, and springs back on release
//
// It also adds a node to each row of [data-m-timeline] that lights up for the
// row under the pointer.
//
// It only runs for a mouse or trackpad with motion allowed. Otherwise this does
// nothing: the element stays hidden and the system pointer is left alone.

type Target =
  | { kind: 'off' }
  | { kind: 'free'; big?: boolean }
  | { kind: 'lens'; size: number }
  | { kind: 'text'; size: number }
  | { kind: 'label'; text: string }
  | { kind: 'loupe'; el: HTMLElement }
  | { kind: 'snap'; el: HTMLElement };

const LOUPE = 150; // loupe diameter, px
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

// How the glass behaves in each state (read by scripts/glass.ts): bezel = width
// of the band that bends light (blank = the whole shape is lens), fringe = colour
// split at the rim. How much it lifts colour is set per state in pointer.css
// (--lg-sat / --lg-bright).
const GLASS: Record<string, { bezel: string; fringe: string }> = {
  free: { bezel: '', fringe: '0.7' },
  lens: { bezel: '11', fringe: '0.3' }, // clear in the middle, so what is under it still reads
  snap: { bezel: '7', fringe: '0.25' }, // only the rim bends, so the label inside stays sharp and true
  label: { bezel: '', fringe: '0.4' },
  loupe: { bezel: '', fringe: '0.45' },
  text: { bezel: '', fringe: '0.7' },
};

// Call before mountGlass(), so the pointer is visible to it and gets its refraction.
export function mountPointer(root: HTMLElement) {
  const found = root.querySelector<HTMLElement>('.gp-pointer');
  const label = found?.querySelector('span');
  if (!found || !label) return false;
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const el = found;
  document.documentElement.dataset.glassPointer = '';

  // ---- The name: keep the solid letters, add a blueprint copy for the loupe to reveal
  // (the heading keeps its aria-label; both copies are hidden from assistive tech)
  const name = root.querySelector<HTMLElement>('[data-m-name]');
  let letterRuns: [Element, Element][] = []; // first and last letter of each line
  if (name) {
    const solid = document.createElement('span');
    solid.className = 'gp-solid';
    solid.setAttribute('aria-hidden', 'true');
    while (name.firstChild) solid.appendChild(name.firstChild);
    const blueprint = solid.cloneNode(true) as HTMLElement;
    blueprint.className = 'gp-blueprint';
    name.append(solid, blueprint);
    letterRuns = [...solid.querySelectorAll('.m-line')].flatMap((line) => {
      const ch = line.querySelectorAll('.m-ch');
      return ch.length ? [[ch[0], ch[ch.length - 1]] as [Element, Element]] : [];
    });
  }
  // The name's box is much wider than its letters (it runs under the photo), so
  // the loupe opens only over the letters themselves. `pad` is larger once it is
  // open, so it does not flicker at the edges or in the gap between the lines.
  function overLetters(x: number, y: number, pad: number) {
    for (const [first, last] of letterRuns) {
      const a = first.getBoundingClientRect(), b = last.getBoundingClientRect();
      if (x >= a.left - pad && x <= b.right + pad && y >= a.top - pad && y <= b.bottom + pad) return true;
    }
    return false;
  }

  // ---- Timeline: one circular node per row
  root.querySelectorAll('[data-m-timeline] > [data-rise]').forEach((row) => {
    const node = document.createElement('i');
    node.className = 'gp-node';
    node.setAttribute('aria-hidden', 'true');
    row.appendChild(node);
  });

  const ownText = (n: Element) => {
    for (const c of n.childNodes) if (c.nodeType === 3 && c.textContent!.trim()) return true;
    return false;
  };

  // ---- What is under the pointer decides what the pointer becomes
  function resolve(under: Element | null): Target {
    if (!under || !root.contains(under)) return { kind: 'off' };
    const overName = under.closest<HTMLElement>('[data-m-name]');
    if (overName) {
      const open = el.dataset.state === 'loupe';
      return overLetters(px, py, open ? 30 : 12) ? { kind: 'loupe', el: overName } : { kind: 'free' };
    }
    const labelled = under.closest<HTMLElement>('[data-cursor]');
    if (labelled) {
      const a = labelled.closest<HTMLAnchorElement>('a');
      const leaves = a && a.host && a.host !== location.host; // opens another site
      return { kind: 'label', text: (labelled.dataset.cursor || '') + (leaves ? ' ↗' : '') };
    }
    const link = under.closest<HTMLElement>('a, button');
    if (link) {
      const r = link.getBoundingClientRect();
      return r.width <= 460 && r.height <= 96 ? { kind: 'snap', el: link } : { kind: 'free', big: true };
    }
    // Things marked as worth a closer look keep the glass circle, a little larger
    const lensed = under.closest<HTMLElement>('[data-lens]');
    if (lensed) return { kind: 'lens', size: Number(lensed.dataset.lens) || 50 };
    // Any run of text gets the text bar, so the lens never sits on words and garbles them.
    // Display type (the marquee) is big enough to read through the lens.
    const text = under.closest('p, h2, h3, h4, li, time, blockquote') || (ownText(under) ? under : null);
    if (text) {
      const size = parseFloat(getComputedStyle(text).fontSize) || 16;
      if (size <= 80) return { kind: 'text', size };
    }
    return { kind: 'free' };
  }

  let px = -100, py = -100, seen = false, down = false, under: Element | null = null, rescan = false;
  window.addEventListener('pointermove', (e) => {
    // A finger on a touch screen is not a pointer to draw
    if (e.pointerType === 'touch') { seen = false; return; }
    px = e.clientX; py = e.clientY; seen = true;
    under = e.target as Element;
  }, { passive: true });
  // Content moves under a still pointer while scrolling
  window.addEventListener('scroll', () => { rescan = true; }, { passive: true });
  document.addEventListener('pointerleave', () => { seen = false; down = false; });
  // Pressing squeezes the glass; it springs back on release
  window.addEventListener('pointerdown', (e) => { down = e.pointerType !== 'touch'; }, { passive: true });
  for (const type of ['pointerup', 'pointercancel', 'dragend', 'blur']) {
    window.addEventListener(type, () => { down = false; }, { passive: true });
  }

  const cur = { x: px, y: py, w: 30, h: 30, r: 15, k: 1 };
  let shownLabel = '', labelW = 0, wasOn = false;
  let lens = 0, lensSet = 0; // radius of the blueprint window in the name, and the value last written
  let last = performance.now();

  function setLens(r: number, x: number, y: number) {
    if (!name || (r === 0 && lensSet === 0)) return;
    const b = name.getBoundingClientRect();
    const s = b.width / name.offsetWidth || 1; // the name scales down as you scroll
    if (r > 0) {
      name.style.setProperty('--gp-x', `${(x - b.left) / s}px`);
      name.style.setProperty('--gp-y', `${(y - b.top) / s}px`);
    }
    name.style.setProperty('--gp-r', `${r / s}px`);
    lensSet = r;
  }

  function frame(now: number) {
    requestAnimationFrame(frame);
    // Easing is tied to elapsed time, so it feels the same at 60 and 120 Hz.
    // `ease(f)` turns "move f of the way per 60 Hz frame" into this frame's share.
    const dt = clamp((now - last) / 1000, 0.001, 0.05);
    last = now;
    const ease = (f: number) => 1 - Math.pow(1 - f, dt * 60);

    if (rescan && seen) { under = document.elementFromPoint(px, py); rescan = false; }
    const t = seen ? resolve(under) : { kind: 'off' as const };
    el.classList.toggle('is-on', t.kind !== 'off');
    if (t.kind === 'off') {
      wasOn = false;
      if (lens) setLens((lens = 0), 0, 0);
      return;
    }

    // Target geometry: centre (x, y), size (w, h), corner radius (r), and how
    // tightly the position follows its target (1 = exactly).
    let x = px, y = py, w = 30, h = 30, r = 15, follow = 1;
    if (t.kind === 'free') {
      w = h = t.big ? 46 : 30;
      if (down) w = h = w * 0.74;
      r = w / 2;
    }
    if (t.kind === 'lens') { w = h = t.size - (down ? 8 : 0); r = w / 2; }
    if (t.kind === 'text') { w = 3; h = clamp(t.size * 1.15, 16, 56); r = 1.5; }
    if (t.kind === 'label') {
      if (t.text !== shownLabel) { label!.textContent = shownLabel = t.text; labelW = label!.offsetWidth; }
      w = labelW + 28; h = 34;
      if (down) { w -= 6; h -= 4; }
      r = h / 2;
    }
    if (t.kind === 'loupe') { w = h = down ? LOUPE - 16 : LOUPE; r = w / 2; }
    if (t.kind === 'snap') {
      const b = t.el.getBoundingClientRect();
      const own = parseFloat(getComputedStyle(t.el).borderTopLeftRadius) || 0;
      const press = down ? 4 : 0;
      const padX = (own ? 7 : 13) - press, padY = (own ? 7 : 9) - press;
      w = b.width + padX * 2; h = b.height + padY * 2;
      r = own ? Math.min(own + padX, h / 2) : 13 - press;
      const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      // Lean a little toward the real pointer so it still feels attached to the hand
      x = cx + (px - cx) * 0.08; y = cy + (py - cy) * 0.12;
      follow = 0.3;
    }

    if (!wasOn) {
      // Coming back from outside the window: appear at the pointer, not slide across the page
      cur.x = x; cur.y = y; cur.k = follow;
      wasOn = true;
    }
    cur.k = lerp(cur.k, follow, ease(0.25));
    const kp = ease(cur.k);
    cur.x = lerp(cur.x, x, kp); cur.y = lerp(cur.y, y, kp);
    const ks = ease(down ? 0.45 : 0.3); // the squeeze is quicker than the release
    cur.w = lerp(cur.w, w, ks); cur.h = lerp(cur.h, h, ks); cur.r = lerp(cur.r, r, ks);

    // The blueprint window in the name is exactly the lens: it grows and shrinks with it
    if (t.kind === 'loupe') lens = cur.w / 2;
    else if (lens) {
      lens = Math.min(lens * (1 - ease(0.35)), cur.w / 2);
      if (lens < 1) lens = 0;
    }
    setLens(lens, cur.x, cur.y);

    const g = GLASS[t.kind];
    if (el.dataset.state !== t.kind) {
      el.dataset.state = t.kind;
      if (g.bezel) el.dataset.glassBezel = g.bezel; else delete el.dataset.glassBezel;
      el.dataset.glassFringe = g.fringe;
    }
    el.classList.toggle('is-down', down);
    el.style.width = `${cur.w}px`;
    el.style.height = `${cur.h}px`;
    el.style.borderRadius = `${cur.r}px`;
    el.style.transform = `translate3d(${cur.x - cur.w / 2}px, ${cur.y - cur.h / 2}px, 0)`;
  }
  requestAnimationFrame(frame);
  return true;
}
