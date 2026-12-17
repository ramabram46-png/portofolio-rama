import { gsap } from 'gsap';
import { ease, prefersReducedMotion } from './env';

let format = (p: number) => String(Math.round(p)).padStart(3, '0');
export const setLoaderFormat = (fn: (p: number) => string) => {
  format = fn;
};
let exit: ((root: HTMLElement) => gsap.core.Timeline) | null = null;
export const setLoaderExit = (fn: (root: HTMLElement) => gsap.core.Timeline) => {
  exit = fn;
};

const MIN = 0.3;
const MAX = 0.5;
// Hard cap: the loader can never stall past this, even if an asset or the
// ticker misbehaves. (The audit measured ~8–10s on full load; the count is
// forced to 100 at MAX and the exit is short, so the loader is gone well
// under 2s in practice.)
const HARD_CAP = 1.6;

function criticalAssets(): Promise<unknown>[] {
  const imgs = [
    ...document.querySelectorAll<HTMLImageElement>(
      'img[data-critical], [data-intro] img',
    ),
  ];
  return [
    document.fonts.ready,
    ...imgs.map((i) => (i.complete ? Promise.resolve() : i.decode().catch(() => {}))),
  ];
}

export async function runLoader(): Promise<void> {
  const root = document.getElementById('loader');
  if (!root) return;
  if (prefersReducedMotion()) {
    await Promise.race([Promise.all(criticalAssets()), wait(MAX)]);
    await gsap.to(root, { autoAlpha: 0, duration: 0.3 });
    return finish(root);
  }
  const count = root.querySelector<HTMLElement>('[data-loader-count]');
  const bar = root.querySelector<HTMLElement>('[data-loader-bar]');
  const tasks = criticalAssets();
  let done = 0;
  const shown = { v: 0 };
  const target = { v: 0 };
  tasks.forEach((t) =>
    t.then(() => {
      done++;
      target.v = (done / tasks.length) * 100;
    }),
  );
  const start = performance.now();

  await new Promise<void>((resolve) => {
    const tick = () => {
      const elapsed = (performance.now() - start) / 1000;
      const timeCap = Math.min(100, (elapsed / MIN) * 100);
      const goal = elapsed > MAX ? 100 : Math.min(target.v, timeCap);
      shown.v += (goal - shown.v) * 0.3;
      if (goal === 100 && shown.v > 97) shown.v = 100;
      if (elapsed > HARD_CAP) shown.v = 100;
      if (count) count.textContent = format(shown.v);
      if (bar) bar.style.transform = `scaleX(${shown.v / 100})`;
      if (shown.v === 100) {
        gsap.ticker.remove(tick);
        resolve();
      }
    };
    gsap.ticker.add(tick);
  });

  // The count is done: start the exit and let the caller continue at once.
  // boot() starts the scroll + hero intro underneath the lifting curtain
  // instead of waiting out the whole exit — that overlap is what gets the
  // hero visible under 2s. The exit still finishes in the background and
  // finish() hides the loader + marks the page loaded.
  const exitPromise = (async () => {
    if (exit) {
      await exit(root);
    } else {
      await gsap
        .timeline()
        .to(root.querySelectorAll('[data-loader-out]'), {
          yPercent: -110,
          duration: 0.22,
          ease: ease.inOut,
          stagger: 0.04,
        })
        .to(
          root,
          { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.32, ease: ease.inOut },
          '-=0.16',
        );
    }
    finish(root);
  })();
  void exitPromise;
}

function finish(root: HTMLElement) {
  root.hidden = true;
  document.documentElement.classList.add('is-loaded');
}

const wait = (s: number) => new Promise((r) => setTimeout(r, s * 1000));
