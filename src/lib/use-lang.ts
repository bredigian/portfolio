import { useEffect, useState } from 'react';
import { CONTENT, Lang } from '@/content';

// El inglés se mantiene en ?lang=en para que los links compartidos sigan funcionando.
const readLang = (): Lang =>
  new URLSearchParams(window.location.search).get('lang') === 'en'
    ? 'en'
    : 'es';

export function useLang() {
  const [lang, setLang] = useState<Lang>(readLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggle = () => {
    const next: Lang = lang === 'es' ? 'en' : 'es';
    const url = new URL(window.location.href);
    if (next === 'en') url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    window.history.replaceState(null, '', url);
    setLang(next);
  };

  return { lang, t: CONTENT[lang], toggle };
}
