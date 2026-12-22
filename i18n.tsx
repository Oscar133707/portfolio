import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/* ==========================================================================
   Site language (SV / EN). Swedish is the default; ?lang=en in the URL or a
   saved choice switches to English. The key is shared with the standalone
   form at /ai-koll/ (public/ai-koll/index.html) so both stay in step.
   Components translate inline with tr('svensk text', 'English text').
   ========================================================================== */

export type Lang = 'sv' | 'en';
export const LANG_KEY = 'oj-lang';

const isLang = (v: unknown): v is Lang => v === 'sv' || v === 'en';

const readInitialLang = (): Lang => {
  if (typeof window === 'undefined') return 'sv';
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (isLang(fromUrl)) return fromUrl;
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (isLang(saved)) return saved;
  } catch {
    /* storage blocked (private mode) — fall back to Swedish */
  }
  return 'sv';
};

// English head tags; the Swedish ones live in index.html and are restored from there
const META_EN = {
  title: 'Oscar Johansson – Elite athlete & freelancer',
  description: 'Oscar Johansson – elite athlete and freelancer in Ljungby, Sweden. Websites, AI automation and AI workshops for businesses.',
};

/** The AI review form, opened in the same language as the site */
export const auditHref = (lang: Lang) => (lang === 'en' ? '/ai-koll/?lang=en' : '/ai-koll/');

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Pick the text for the current language */
  tr: <T,>(sv: T, en: T) => T;
}

const LangContext = createContext<LangContextValue | null>(null);

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  // Swedish head tags as written in index.html, captured once
  const [metaSv] = useState(() => ({
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
  }));

  useEffect(() => {
    document.documentElement.lang = lang;
    const meta = lang === 'en' ? META_EN : metaSv;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [lang, metaSv]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_KEY, next);
    } catch {
      /* ignore */
    }
    // Keep the URL shareable in the chosen language, without adding history entries
    const url = new URL(window.location.href);
    if (next === 'en') url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    window.history.replaceState(null, '', url);
  }, []);

  const value = useMemo<LangContextValue>(
    () => ({ lang, setLang, tr: (sv, en) => (lang === 'en' ? en : sv) }),
    [lang, setLang]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

export const useLang = (): LangContextValue => {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>');
  return ctx;
};

interface LangSwitchProps {
  className?: string;
  /** Classes for the active / inactive language (e.g. white over the mobile hero photo) */
  activeClassName?: string;
  idleClassName?: string;
}

/** "SV / EN" text switch, as on sixtenhultback.se — active language in accent blue */
export const LangSwitch: React.FC<LangSwitchProps> = ({
  className = '',
  activeClassName = 'text-accent-ljus',
  idleClassName = 'text-dump-svag hover:text-fg',
}) => {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Språk / Language" className={`flex items-center text-[13px] font-semibold tracking-wide ${className}`}>
      {(['sv', 'en'] as const).map((l, i) => (
        <React.Fragment key={l}>
          {i > 0 && (
            <span aria-hidden="true" className="opacity-40">
              /
            </span>
          )}
          <button
            type="button"
            lang={l}
            aria-pressed={lang === l}
            onClick={() => setLang(l)}
            className={`min-h-[44px] !min-w-[36px] px-1.5 transition-colors ${lang === l ? activeClassName : idleClassName}`}
          >
            {l.toUpperCase()}
          </button>
        </React.Fragment>
      ))}
    </div>
  );
};
