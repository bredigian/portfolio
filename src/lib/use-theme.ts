import { useState } from 'react';

export type Theme = 'dark' | 'light';

// El tema inicial lo aplica el script de index.html, antes del primer pintado.
const readTheme = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Sin almacenamiento disponible, la elección dura hasta recargar.
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'light' ? '#f6f5f1' : '#0a0a0b');
    setTheme(next);
  };

  return { theme, toggle };
}
