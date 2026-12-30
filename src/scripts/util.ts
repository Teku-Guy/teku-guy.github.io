// Small helpers shared by the client scripts.
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
/** True when the visitor has asked their system for less motion. */
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Where the pointer is inside an element: x and y run 0–1 across and down it; w and h are its size in px. */
export function pointerIn(el: Element, e: PointerEvent) {
  const r = el.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, w: r.width, h: r.height };
}
