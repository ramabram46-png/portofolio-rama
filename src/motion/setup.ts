// Global motion for this site: runs once on the client, before the first page initializes.
// Driver: scroll progress fills the dimension line, header progress and dock progress.
// Idle: the lanyard ID card sways slowly; paused off screen and off under reduced motion.
import { gsap } from 'gsap';
import { ease, onScroll, prefersReducedMotion, setLoaderExit, setLoaderFormat } from '@/engine';

export function setupMotion() {
  setLoaderFormat((p) => String(Math.round(p)).padStart(3, '0'));

  // Short exit (~0.42s): the count is already done, so the curtain just
  // sweeps away quickly while the hero intro plays underneath it.
  setLoaderExit((root) =>
    gsap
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
      ),
  );

  // Scroll driver: one progress value feeds every dimension line on the page.
  onScroll(({ progress }) => {
    document.querySelectorAll<HTMLElement>('[data-dim-fill]').forEach((el) => {
      el.style.transform = `scaleY(${progress})`;
    });
    document.querySelectorAll<HTMLElement>('[data-scroll-progress]').forEach((el) => {
      el.style.transform = `scaleX(${progress})`;
    });
  });

  // Idle sway for the ID card, driven by the GSAP ticker.
  if (!prefersReducedMotion()) {
    let t = 0;
    gsap.ticker.add(() => {
      const card = document.querySelector<HTMLElement>('[data-id-card]');
      if (!card) return;
      const r = card.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      t += 0.016;
      gsap.set(card, { rotation: Math.sin(t * 0.5) * 1 });
    });
  }
}
