// Real refraction for every .lg-glass surface.
//
// Liquid Glass is not frosted glass: it is nearly clear and *bends* what is
// behind it around the rim, like a lens. CSS blur cannot do that, so each glass
// element gets its own SVG filter used as its backdrop-filter:
//
//   1. A displacement map is drawn on a canvas for the element's exact size
//      and corner radius. Red/green encode how far each pixel should sample
//      toward the centre; it is neutral in the middle and ramps up through a
//      "bezel" band at the rim, following the rounded-rectangle outline.
//   2. feDisplacementMap applies it to the backdrop three times at slightly
//      different strengths, one per colour channel, and the channels are
//      recombined. That split is the faint colour fringe on the rim.
//
// backdrop-filter: url(...) only works in Chromium. Elsewhere this module does
// nothing and the surfaces keep their CSS-only fallback (blur + highlights).

const SVG_NS = 'http://www.w3.org/2000/svg';
// Finished maps by size, least recently used first. The pointer asks for a new
// size on every frame of a morph and comes back to the same sizes often. A lap
// of the pointer over a few targets touches about 160 sizes, so the cache has
// to hold more than that to be of use; 256 maps are about 2 MB at most.
const cache = new Map<string, string>();
const CACHE_MAX = 256;
let uid = 0;

function supportsRefraction() {
  return /Chrom(e|ium)\//.test(navigator.userAgent) && CSS.supports('backdrop-filter', 'url(#a)');
}

// Displacement map for a w×h rounded rectangle with corner radius r.
function buildMap(w: number, h: number, r: number, bezel: number) {
  const key = `${w}x${h}x${Math.round(r)}x${Math.round(bezel)}`;
  const hit = cache.get(key);
  if (hit) {
    // Move it to the end, so the sizes in use are the last to be dropped
    cache.delete(key);
    cache.set(key, hit);
    return hit;
  }

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  // The pixels are written once and read straight back as a PNG. This keeps
  // the canvas in ordinary memory, so that read does not wait on the GPU.
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  const img = ctx.createImageData(w, h);
  const data = img.data;
  const cx = w / 2, cy = h / 2;
  const hx = w / 2 - r, hy = h / 2 - r;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - cx, py = y + 0.5 - cy;
      const ax = Math.abs(px) - hx, ay = Math.abs(py) - hy;
      // Signed distance to the outline, and the outward normal at this pixel
      let dist: number, nx: number, ny: number;
      if (ax > 0 && ay > 0) {
        const l = Math.hypot(ax, ay) || 1;
        dist = l - r;
        nx = (ax / l) * Math.sign(px);
        ny = (ay / l) * Math.sign(py);
      } else if (ax > ay) {
        dist = ax - r; nx = Math.sign(px); ny = 0;
      } else {
        dist = ay - r; nx = 0; ny = Math.sign(py);
      }
      const depth = -dist;                                   // px inside the edge
      const t = depth <= 0 ? 1 : Math.max(0, 1 - depth / bezel);
      const m = t * t * (0.35 + 0.65 * t);                    // steep near the rim, flat inside
      const i = (y * w + x) * 4;
      data[i] = 128 - nx * m * 127;                           // sample toward the centre
      data[i + 1] = 128 - ny * m * 127;
      data[i + 2] = 128;
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const url = canvas.toDataURL();
  if (cache.size >= CACHE_MAX) cache.delete(cache.keys().next().value!);
  cache.set(key, url);
  return url;
}

function el<K extends keyof SVGElementTagNameMap>(name: K, attrs: Record<string, string | number> = {}) {
  const node = document.createElementNS(SVG_NS, name);
  for (const k in attrs) node.setAttribute(k, String(attrs[k]));
  return node;
}

const CHANNELS = ['r', 'g', 'b'] as const;
type Channel = (typeof CHANNELS)[number];
const CHANNEL: Record<Channel, string> = {
  r: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0',
  g: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0',
  b: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0',
};

function createFilter(defs: SVGDefsElement) {
  const id = `lg-refract-${uid++}`;
  const filter = el('filter', { id, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB', x: 0, y: 0 });
  const image = el('feImage', { x: 0, y: 0, preserveAspectRatio: 'none', result: 'map' });
  filter.appendChild(image);
  const maps = {} as Record<Channel, SVGFEDisplacementMapElement>;
  for (const c of CHANNELS) {
    maps[c] = el('feDisplacementMap', { in: 'SourceGraphic', in2: 'map', xChannelSelector: 'R', yChannelSelector: 'G', result: `d${c}` });
    filter.appendChild(maps[c]);
    filter.appendChild(el('feColorMatrix', { in: `d${c}`, type: 'matrix', values: CHANNEL[c], result: c }));
  }
  filter.appendChild(el('feBlend', { in: 'r', in2: 'g', mode: 'screen', result: 'rg' }));
  filter.appendChild(el('feBlend', { in: 'rg', in2: 'b', mode: 'screen' }));
  defs.appendChild(filter);
  return { id, filter, image, maps };
}

type Filter = ReturnType<typeof createFilter>;

export function mountGlass(scope: ParentNode = document) {
  // ?refract=off forces the CSS-only fallback, to preview what Safari gets
  if (new URLSearchParams(location.search).get('refract') === 'off') return false;
  if (!supportsRefraction()) return false;

  const svg = el('svg', { width: 0, height: 0, 'aria-hidden': 'true' });
  svg.style.cssText = 'position:absolute;width:0;height:0;pointer-events:none';
  const defs = el('defs');
  svg.appendChild(defs);
  document.body.appendChild(svg);

  const state = new WeakMap<HTMLElement, { w: number; h: number; f: Filter; want: string }>();
  const pending = new Set<HTMLElement>();
  let queued = false;

  function build(node: HTMLElement) {
    const w = Math.round(node.offsetWidth), h = Math.round(node.offsetHeight);
    if (w < 8 || h < 8) return;
    const st = state.get(node);
    const d = node.dataset;
    const want = `${d.glassBezel || ''}|${d.glassFringe || ''}`;
    if (st && st.w === w && st.h === h && st.want === want) return;

    const cs = getComputedStyle(node);
    const r = Math.min(parseFloat(cs.borderTopLeftRadius) || 0, w / 2, h / 2);
    // The bezel is the band at the rim that bends light. It never exceeds the
    // corner radius, so the map has no seam where straight edges meet corners.
    // data-glass-bezel="<px>" narrows it further, for glass that frames content
    // (the middle stays undistorted) rather than acting as a lens.
    const auto = Math.max(4, Math.min(r || 8, 26, Math.min(w, h) / 2));
    const bezel = Math.min(auto, Number(d.glassBezel) || auto);
    const scale = bezel * 2.3;
    // data-glass-fringe="<0..1>" scales the colour fringe at the rim (1 = full).
    const fringe = d.glassFringe === undefined ? 1 : Math.max(0, Number(d.glassFringe) || 0);

    const f = st?.f ?? createFilter(defs);
    for (const sized of [f.filter, f.image]) {
      sized.setAttribute('width', String(w));
      sized.setAttribute('height', String(h));
    }
    f.image.setAttribute('href', buildMap(w, h, r, bezel));
    f.maps.r.setAttribute('scale', String(scale));
    f.maps.g.setAttribute('scale', String(scale * (1 - 0.07 * fringe)));
    f.maps.b.setAttribute('scale', String(scale * (1 - 0.14 * fringe)));

    if (!st) node.style.backdropFilter = `url(#${f.id}) blur(var(--lg-blur)) saturate(var(--lg-sat, 165%)) brightness(var(--lg-bright, 1.07))`;
    state.set(node, { w, h, f, want });
  }

  function flush() {
    queued = false;
    pending.forEach(build);
    pending.clear();
  }
  const ro = new ResizeObserver((entries) => {
    entries.forEach((e) => pending.add(e.target as HTMLElement));
    if (!queued) {
      queued = true;
      requestAnimationFrame(flush);
    }
  });

  scope.querySelectorAll<HTMLElement>('.lg-glass').forEach((node) => ro.observe(node));
  document.documentElement.dataset.refract = '';
  return true;
}
