// Client entry for every page (loaded by BaseLayout).
import { mountMotion } from './motion';
import { mountGlass } from './glass';
import { mountPointer } from './pointer';
import { mountProjects } from './projects';
import { pointerIn } from './util';

const html = document.documentElement;

// The floating nav bar tightens once the page is scrolled (see the `scrolled:` variant)
const onScroll = () => html.toggleAttribute('data-scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Specular sheen follows the pointer across the glass surface it is over, and
// across whatever asks for the same light with [data-sheen] (a project's tile)
document.addEventListener(
  'pointermove',
  (e) => {
    const target = e.target as Element | null;
    for (const lit of new Set([target?.closest<HTMLElement>('.lg-glass'), target?.closest<HTMLElement>('[data-sheen]')])) {
      if (!lit) continue;
      const { x, y } = pointerIn(lit, e);
      lit.style.setProperty('--mx', `${x * 100}%`);
      lit.style.setProperty('--my', `${y * 100}%`);
    }
  },
  { passive: true },
);

const root = document.querySelector<HTMLElement>('[data-motion]');
if (root) {
  // Intro, reactive backdrop, tilt, reveals, pinned reel, nav pill
  mountMotion(root);
  // The glass pointer that replaces the system arrow (mouse or trackpad only).
  // It goes before mountGlass so the pointer gets its refraction too.
  mountPointer(root);
}

// The Projects section: reel cards that open, the sheet of all projects, a project's details
mountProjects(document);

// Real edge refraction for glass surfaces (Chromium only; frosted fallback elsewhere)
mountGlass(document);
