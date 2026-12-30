// Class sets shared by the page sections.
/** A page section. On a phone the padding is smaller: two sections' worth should not blank out a third of the screen. */
export const block = 'mx-auto max-w-[78rem] px-gutter pt-36 pb-24 max-desk:pt-20 max-desk:pb-12';
/** A page of its own (the blog): more room under the nav bar. The page adds its max-width. */
export const page = 'mx-auto px-gutter pt-44 pb-24 max-desk:pt-28 max-desk:pb-12';
export const h2 = 'text-[length:clamp(2.2rem,6vw,5rem)] leading-none font-bold tracking-[-0.04em]';
export const heading = 'mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-3';
export const kicker = 'text-[0.8rem] font-semibold tracking-[0.14em] text-white/70 uppercase';
/** Small secondary text. */
export const small = 'text-[0.9rem] text-white/70';
export const when = `${small} tabular-nums`;
/** The line under a row's title. */
export const note = 'mt-1 max-w-[44rem] text-white/70';
export const chip = 'lg-glass rounded-full px-[0.95rem] py-2 text-[0.9rem]';
/** A link chip, 44px tall so it is easy to tap. */
export const pill = 'inline-flex min-h-[44px] items-center rounded-full bg-white/10 px-4 text-[0.9rem] hover:bg-white/22';
/** A quiet text link, 44px tall for tapping; the negative margin keeps it from moving the text around it. The link adds its text size. */
export const textLink = '-my-[11px] inline-flex min-h-[44px] items-center text-white/70 hover:text-white';

/** A list row: columns on desktop, stacked on a phone. */
const rowBase = 'grid gap-6 border-b border-white/14 max-desk:grid-cols-1 max-desk:gap-[0.3rem]';
/** A timeline row: dates · title · place. */
export const row = `${rowBase} grid-cols-[11rem_1fr_auto] items-baseline py-[1.6rem]`;
/** A post row that lights up on hover: date · title · arrow. */
export const postRow = `${rowBase} group grid-cols-[9rem_1fr_auto] items-center rounded-[1.25rem] px-4 py-7 hover:bg-white/7`;
export const postTitle =
  'text-[length:clamp(1.3rem,2.6vw,2.2rem)] font-semibold tracking-[-0.025em] transition-transform duration-500 ease-glide group-hover:translate-x-3';
export const postArrow =
  '-translate-x-4 text-[1.5rem] opacity-0 transition-[opacity,translate] duration-500 ease-glide group-hover:translate-x-0 group-hover:opacity-100 max-desk:hidden';
