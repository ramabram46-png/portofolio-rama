import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './env';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
const listeners = new Set<(s: ScrollState) => void>();

export type ScrollState = { y: number; velocity: number; progress: number };
const state: ScrollState = { y: 0, velocity: 0, progress: 0 };

export function initScroll() {
  if (lenis || prefersReducedMotion()) {
    if (!lenis) addEventListener('scroll', nativeTick, { passive: true });
    return;
  }
  // Header is sticky (64px + 2px progress line, taller on mobile where a
  // second nav row appears): anchor jumps must stop below it, otherwise
  // section headings land hidden underneath. The offset is measured from the
  // real header height at click time (see onAnchorClick) instead of a fixed
  // number, so it stays right on every viewport. Lenis's own anchor handling
  // is off: it only supports a fixed offset.
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, touchMultiplier: 1.2, anchors: false });
  addEventListener('click', onAnchorClick);
  lenis.on('scroll', (l: Lenis) => {
    state.y = l.scroll;
    state.velocity = l.velocity;
    state.progress = l.limit > 0 ? l.scroll / l.limit : 0;
    ScrollTrigger.update();
    listeners.forEach((fn) => fn(state));
  });
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

function nativeTick() {
  const max = document.documentElement.scrollHeight - innerHeight;
  state.velocity = scrollY - state.y;
  state.y = scrollY;
  state.progress = max > 0 ? scrollY / max : 0;
  listeners.forEach((fn) => fn(state));
}

export const onScroll = (fn: (s: ScrollState) => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
export const scrollState = () => state;
export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();
export function resetScroll() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else scrollTo(0, 0);
  state.y = 0;
  state.velocity = 0;
}
export function scrollToTarget(target: string | HTMLElement | number, offset = -80) {
  if (lenis) lenis.scrollTo(target, { duration: 1.4, offset, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else if (typeof target === 'number') scrollTo({ top: target });
  else {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    // No Lenis (reduced motion): apply the same header offset manually.
    // Do NOT use scrollIntoView() — sections no longer carry
    // scroll-margin-top because Lenis already subtracts it, and having both
    // double-counted the offset (sections landed ~84px too low).
    scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset });
  }
}

// Same-page anchor clicks ("#perjalanan" etc.): smooth-scroll to the target
// stopping below the sticky header. The header is 66px on desktop but ~110px
// on mobile (second nav row), so the offset is measured live instead of fixed.
// Skips links another handler already claimed (e.g. the Finder's open button),
// the skip-link (native behaviour moves focus), and hashes with no target
// on this page (e.g. header links on case pages are "/#..." instead).
function onAnchorClick(e: MouseEvent) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element).closest('a[href^="#"]') as HTMLAnchorElement | null;
  if (!a || a.classList.contains('skip-link')) return;
  const hash = a.getAttribute('href');
  if (!hash || hash.length < 2) return;
  const el = document.querySelector(hash);
  if (!el) return;
  e.preventDefault();
  const header = document.querySelector('header');
  const offset = -(header ? header.getBoundingClientRect().height + 14 : 80);
  scrollToTarget(el as HTMLElement, offset);
  history.replaceState(null, '', hash);
}
