'use client';
import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { boot, cleanup, enter, leave, onPage, scrollToTarget, type PageFn } from './index';

export function Engine({ setup }: { setup?: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const mode = useRef<'idle' | 'push' | 'pop'>('idle');
  const first = useRef(true);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    boot(setup);
  }, []);

  useEffect(() => {
    const onClick = async (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      const a = (e.target as Element).closest('a');
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download') || a.hasAttribute('data-no-transition'))
        return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      e.preventDefault();
      if (mode.current !== 'idle') return;
      mode.current = 'push';
      const href = url.pathname + url.search + url.hash;
      router.prefetch(href);
      await leave();
      cleanup();
      router.push(href, { scroll: false });
    };
    const onPop = () => {
      mode.current = 'pop';
      cleanup();
    };
    document.addEventListener('click', onClick, true);
    addEventListener('popstate', onPop);
    return () => {
      document.removeEventListener('click', onClick, true);
      removeEventListener('popstate', onPop);
    };
  }, [router]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const pop = mode.current === 'pop';
    mode.current = 'idle';
    // `enter()` resets the scroll to the top, which throws away the hash:
    // "Kembali ke proyek" (/#proyek) and any /#section link from a case page
    // landed at the top of the home page instead of the section. After the
    // transition, scroll to the hash target (with the sticky-header offset)
    // when this was a forward navigation carrying one.
    const hash = location.hash;
    enter({ transition: !pop, scrollTop: !pop }).then(() => {
      if (!pop && hash) {
        const el = document.querySelector(hash);
        if (el) {
          const header = document.querySelector('header');
          const offset = -(header ? header.getBoundingClientRect().height + 14 : 80);
          scrollToTarget(el as HTMLElement, offset);
        }
      }
    });
  }, [pathname]);

  return null;
}

export function usePage(fn: PageFn) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => onPage(fn), []);
}
