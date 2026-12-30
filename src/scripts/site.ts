// Client entry for every page (loaded by BaseLayout).
import { mountMotion } from './motion';
import { mountGlass } from './glass';
import { mountPointer } from './pointer';
import { mountProjects } from './projects';

const html = document.documentElement;

// The floating nav bar tightens once the page is scrolled (see the `scrolled:` variant)
const onScroll = () => html.toggleAttribute('data-scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Specular sheen follows the pointer across each glass surface
document.addEventListener(
  'pointermove',
  (e) => {
    const glass = (e.target as Element | null)?.closest<HTMLElement>('.lg-glass');
    if (!glass) return;
    const r = glass.getBoundingClientRect();
    glass.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    glass.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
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
