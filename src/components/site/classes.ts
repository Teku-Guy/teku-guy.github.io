// Class sets shared by the page sections.
/** A page section. On a phone the padding is smaller: two sections' worth should not blank out a third of the screen. */
export const block = 'mx-auto max-w-[78rem] px-gutter pt-36 pb-24 max-[860px]:pt-20 max-[860px]:pb-12';
export const h2 = 'text-[length:clamp(2.2rem,6vw,5rem)] leading-none font-bold tracking-[-0.04em]';
export const heading = 'mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-3';
export const kicker = 'text-[0.8rem] font-semibold tracking-[0.14em] text-white/70 uppercase';
export const when = 'text-[0.9rem] text-white/70 tabular-nums';
export const chip = 'lg-glass lg-clear rounded-full px-[0.95rem] py-2 text-[0.9rem]';
/** A link chip, 44px tall so it is easy to tap. */
export const pill = 'inline-flex min-h-[44px] items-center rounded-full bg-white/10 px-4 text-[0.9rem] hover:bg-white/22';
/** A list row that lights up on hover: date · title · arrow. */
export const postRow =
  'group grid grid-cols-[9rem_1fr_auto] items-center gap-6 rounded-[1.25rem] border-b border-white/14 px-4 py-7 hover:bg-white/7 max-[860px]:grid-cols-1 max-[860px]:gap-[0.3rem]';
export const postTitle =
  'text-[length:clamp(1.3rem,2.6vw,2.2rem)] font-semibold tracking-[-0.025em] transition-transform duration-500 ease-glide group-hover:translate-x-3';
export const postArrow =
  '-translate-x-4 text-[1.5rem] opacity-0 transition-[opacity,translate] duration-500 ease-glide group-hover:translate-x-0 group-hover:opacity-100 max-[860px]:hidden';
