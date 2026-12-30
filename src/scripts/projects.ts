// The Projects section (components/home/Work.astro, components/projects/).
// Styles: src/styles/projects.css.
//
//   Reel      pressing a card raises its glass caption over the picture, to show
//             the details and links; pressing again lowers it
//   Sheet     the reel's last card opens the sheet of all projects; its filters
//             show one kind of project
//   Details   pressing a tile opens that project's details over the list
//
// The sheet and the details are each a step in the browser's history, so Back
// closes the details, then the sheet, and Forward opens them again:
//   null                                the page
//   { projects: true }                  the sheet
//   { projects: true, project: id }     the sheet with that project's details

type Open = { projects: true; project?: string };
/** What a history entry says is open; null for an entry that is just the page. */
const read = (state: unknown): Open | null =>
  typeof state === 'object' && state !== null && 'projects' in state ? (state as Open) : null;

export function mountProjects(root: ParentNode) {
  const reel = root.querySelector<HTMLElement>('[data-pj-reel]');
  const sheet = root.querySelector<HTMLElement>('[data-pj-sheet]');
  const open = reel?.querySelector<HTMLElement>('[data-pj-open]');
  if (!reel || !sheet || !open) return;

  const html = document.documentElement;
  const one = (selector: string) => sheet.querySelector<HTMLElement>(selector)!;
  const all = (selector: string) => [...sheet.querySelectorAll<HTMLElement>(selector)];
  const focus = (el: HTMLElement) => el.focus({ preventScroll: true });

  // ---- Reel: press a card's picture or caption to raise or lower the caption
  function raise(card: HTMLElement, on: boolean) {
    // Where the reel is pinned the card must not change height (see projects.css)
    card.style.minHeight = on ? `${card.offsetHeight}px` : '';
    card.classList.toggle('is-open', on);
    card.querySelector('[aria-expanded]')?.setAttribute('aria-expanded', String(on));
    // What the glass pointer says over the card
    for (const t of card.querySelectorAll<HTMLElement>('[data-pj-toggle]')) {
      t.dataset.cursor = on ? 'Close' : 'View more';
      t.dataset.cursorIcon = on ? 'close' : 'plus';
    }
  }
  reel.addEventListener('click', (e) => {
    const card = (e.target as Element).closest('[data-pj-toggle]')?.closest<HTMLElement>('[data-pj-card]');
    if (!card) return;
    const on = !card.classList.contains('is-open');
    for (const other of reel.querySelectorAll<HTMLElement>('[data-pj-card].is-open')) raise(other, false);
    raise(card, on);
  });

  // ---- Sheet and details: show what a history entry says
  const scroller = one('[data-pj-scroll]');
  const back = one('[data-pj-back]');
  const layer = one('[data-pj-layer]');
  const card = one('[data-pj-detail-card]');
  const details = all('[data-pj-detail]');
  let lastTile: HTMLElement | null = null; // the tile to hand focus back to

  // Everything on the page outside the sheet. While the sheet is open none of
  // it can be reached, by Tab or by a screen reader: the sheet says it is modal
  // (aria-modal), and `inert` on the rest is what makes that true.
  const outside: HTMLElement[] = [];
  for (let el: HTMLElement = sheet; el !== document.body && el.parentElement; el = el.parentElement) {
    for (const sibling of el.parentElement.children) {
      if (sibling !== el && sibling instanceof HTMLElement && !sibling.matches('script, astro-dev-toolbar, [aria-hidden="true"]')) outside.push(sibling);
    }
  }

  function show(state: Open | null) {
    const isOpen = !!state;
    const wasOpen = sheet!.classList.contains('is-open');
    const detail = details.find((d) => d.dataset.pjDetail === state?.project);

    sheet!.classList.toggle('is-open', isOpen);
    sheet!.inert = !isOpen;
    for (const el of outside) el.inert = isOpen;
    html.style.overflow = isOpen ? 'hidden' : '';

    if (detail) {
      for (const d of details) d.hidden = d !== detail;
      card.setAttribute('aria-labelledby', `pj-title-${detail.dataset.pjDetail}`);
      one('[data-pj-detail-scroll]').scrollTop = 0;
    }
    layer.classList.toggle('is-open', !!detail);
    layer.inert = !detail;
    scroller.inert = !!detail;

    if (detail) focus(card.querySelector<HTMLElement>('[data-pj-close]')!);
    else if (isOpen && wasOpen && lastTile) focus(lastTile);
    else if (isOpen) {
      scroller.scrollTop = 0;
      focus(back);
    } else if (wasOpen) focus(open!);
  }

  // Going back to the page, the browser would scroll it to #projects, the start
  // of the reel. So its own scroll restoring is switched off while the sheet is
  // open, and the page is put back where it was by hand.
  let pageY = -1; // -1: not known (the page was reloaded with the sheet open)
  open.addEventListener('click', () => {
    pageY = scrollY;
    lastTile = null;
    history.scrollRestoration = 'manual';
    history.pushState({ projects: true } satisfies Open, '');
    show(read(history.state));
  });
  window.addEventListener('popstate', (e) => {
    const wasOpen = sheet.classList.contains('is-open');
    const state = read(e.state);
    if (state && !wasOpen) pageY = scrollY;
    show(state);
    if (state || !wasOpen) return;
    // Not known: go to the end of the reel, where the card that opens the sheet is
    if (pageY < 0) pageY = Math.max(reel.offsetTop, reel.offsetTop + reel.offsetHeight - innerHeight);
    const restore = () => scrollTo({ top: pageY, behavior: 'instant' });
    restore();
    requestAnimationFrame(() => {
      restore();
      focus(open);
      history.scrollRestoration = 'auto';
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sheet.classList.contains('is-open')) history.back();
  });

  const shown = one('[data-pj-shown]');
  const filters = all('[data-pj-filter]');
  const years = all('[data-pj-year]');
  sheet.addEventListener('click', (e) => {
    const target = e.target as Element;

    const tile = target.closest<HTMLElement>('[data-pj-project]');
    if (tile) {
      lastTile = tile;
      history.pushState({ projects: true, project: tile.dataset.pjProject } satisfies Open, '');
      show(read(history.state));
      return;
    }
    if (target.closest('[data-pj-back], [data-pj-close]')) {
      history.back();
      return;
    }

    // A filter: show one kind of project, and only the years that have one
    const filter = target.closest<HTMLElement>('[data-pj-filter]');
    if (!filter) return;
    const kind = filter.dataset.pjFilter;
    let total = 0;
    for (const f of filters) f.setAttribute('aria-pressed', String(f === filter));
    for (const year of years) {
      let n = 0;
      for (const t of year.querySelectorAll<HTMLElement>('[data-pj-project]')) {
        const on = kind === 'All' || t.dataset.kind === kind;
        t.hidden = !on;
        if (on) n++;
      }
      year.hidden = !n;
      year.querySelector('[data-pj-count]')!.textContent = String(n);
      total += n;
    }
    shown.textContent = String(total);
  });

  // A reload keeps the history entry, so the page can load "inside" the sheet
  // or a project's details: show what the entry says
  if (read(history.state)) show(read(history.state));
}
