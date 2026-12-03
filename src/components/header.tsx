import { ThemeToggle } from '@/components/theme-toggle';
import { Content, Lang } from '@/content';

type Props = { t: Content; lang: Lang; onToggleLang: () => void };

export function Header({ t, lang, onToggleLang }: Props) {
  const links = ['experience', 'projects', 'stack', 'contact'] as const;

  return (
    <header className='fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/70 backdrop-blur-md'>
      <nav className='shell flex h-16 items-center justify-between gap-4 font-mono text-xs'>
        <a href='#top' className='font-semibold tracking-tight'>
          &lt;GB<span className='text-accent'>_</span>DEV&gt;
        </a>
        <div className='flex items-center gap-3'>
          <ul className='mr-3 hidden gap-6 text-mist sm:flex'>
            {links.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className='transition-colors hover:text-paper'
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle t={t} />
          <button
            type='button'
            onClick={onToggleLang}
            aria-label={t.nav.switchLang}
            className='rounded-full border border-line px-3 py-1.5 uppercase transition-colors hover:border-accent hover:text-accent'
          >
            {lang === 'es' ? 'en' : 'es'}
          </button>
        </div>
      </nav>
      <div className='progress h-px origin-left scale-x-0 bg-accent' />
    </header>
  );
}
