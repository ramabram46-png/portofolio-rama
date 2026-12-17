'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { Lang } from '@/data/site';

type LangCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  allOpen: boolean;
  setAllOpen: (v: boolean) => void;
};

const Ctx = createContext<LangCtx>({ lang: 'id', setLang: () => {}, allOpen: false, setAllOpen: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('id');
  const [allOpen, setAllOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('portfolio-lang');
      if (saved === 'id' || saved === 'en') setLangState(saved);
    } catch {
      /* storage unavailable */
    }
  }, []);

  // Keep the document language in sync so screen readers pronounce the
  // toggled language correctly (layout hardcodes lang="id").
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem('portfolio-lang', l);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang, allOpen, setAllOpen }), [lang, setLang, allOpen]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang() {
  return useContext(Ctx);
}
