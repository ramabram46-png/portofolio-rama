import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initScroll, resetScroll, scrollToTarget, startScroll, stopScroll } from './scroll';
import { initReveals } from './reveal';
import { initCursor, initMagnetic } from './interactions';
import { runLoader } from './loader';
import { playEnter, playLeave } from './transition';
import { prefersReducedMotion } from './env';

export { onScroll, scrollState, scrollToTarget, stopScroll, startScroll } from './scroll';
export { setTransition } from './transition';
export { setLoaderFormat, setLoaderExit } from './loader';
export { ease, isTouch, isMobile, prefersReducedMotion } from './env';

export type PageFn = (page: { intro: gsap.core.Timeline; path: string }) => void | (() => void);
const pageFns = new Set<PageFn>();
const cleanups: (() => void)[] = [];
let ctx: gsap.Context | null = null;
let intro: gsap.core.Timeline | null = null;
let ready = false;
let booted = false;

// Watchdog against a stalled page transition (the live-site audit caught the
// page rendering blank — navy, DOM complete — on ~1/3 of client-side
// navigations, recovering only after ~10s). Whatever stalls, the page must
// never stay invisible: after a grace period past the normal intro, force
// the curtain down and force any still-hidden in-viewport reveal visible.
// `navEpoch` invalidates a pending watchdog when a newer navigation starts.
let navEpoch = 0;
let watchdog: ReturnType<typeof setTimeout> | null = null;

function armRevealWatchdog() {
  if (watchdog) clearTimeout(watchdog);
  const epoch = navEpoch;
  watchdog = setTimeout(() => {
    if (epoch !== navEpoch) return;
    // The curtain must never stay covering the page.
    const curtain = document.getElementById('curtain');
    if (curtain) {
      const cs = getComputedStyle(curtain);
      if (cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.05) {
        gsap.set(curtain, { autoAlpha: 0 });
      }
    }
    // Any reveal element still hidden in the viewport after the grace period
    // has a stalled (or never-run) intro/scroll tween: kill it and force the
    // element to its visible end state. Below-fold elements are untouched —
    // their ScrollTriggers will still fire on scroll.
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom <= 0 || r.top >= innerHeight) return;
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.05) {
        gsap.killTweensOf(el);
        gsap.set(el, { autoAlpha: 1, y: 0, clearProps: 'clipPath,scale,rotate' });
      }
    });
  }, 2500);
}

export function onPage(fn: PageFn) {
  pageFns.add(fn);
  if (ready) runPageFn(fn);
  return () => {
    pageFns.delete(fn);
  };
}

function runPageFn(fn: PageFn) {
  ctx?.add(() => {
    const c = fn({ intro: intro!, path: location.pathname });
    if (typeof c === 'function') cleanups.push(c);
  });
}

export function syncFlags() {
  const h = document.documentElement.classList;
  h.add('js', 'is-booted');
  h.toggle('motion', !prefersReducedMotion());
}

function initPage() {
  syncFlags();
  document.getElementById('cursor')?.classList.remove('is-active');
  ctx = gsap.context(() => {
    intro = initReveals(document);
    initMagnetic(document);
  });
  ready = true;
  pageFns.forEach(runPageFn);
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

export async function boot(setup?: () => void) {
  if (booted) return;
  booted = true;
  syncFlags();
  initScroll();
  initCursor();
  setup?.();
  stopScroll();
  initPage();
  await runLoader();
  startScroll();
  intro?.play();
  armRevealWatchdog();
  // Full loads carrying a hash (a shared /#keahlian link, or a plain
  // <a href="/#..."> from a case page, which the transition engine leaves to
  // the browser): the browser's native hash jump runs before Lenis exists and
  // is lost — Lenis snaps the scroll back to where it started, and layout
  // shift moves the target afterwards anyway. Re-apply the jump now, with
  // the sticky-header offset, against the final layout.
  if (location.hash) {
    const el = document.querySelector(location.hash);
    if (el) {
      const header = document.querySelector('header');
      const offset = -(header ? header.getBoundingClientRect().height + 14 : 80);
      scrollToTarget(el as HTMLElement, offset);
    }
  }
}

export async function leave() {
  stopScroll();
  await playLeave();
}

export function cleanup() {
  if (!ready) return;
  ready = false;
  navEpoch++;
  if (watchdog) clearTimeout(watchdog);
  cleanups.splice(0).forEach((c) => c());
  ctx?.revert();
  ctx = null;
}

export async function enter({ transition = true, scrollTop = true } = {}) {
  if (!booted) return;
  cleanup();
  if (scrollTop) resetScroll();
  initPage();
  if (transition) await playEnter();
  startScroll();
  intro?.play();
  armRevealWatchdog();
}
