import { Content } from '@/content';
import { useTheme } from '@/lib/use-theme';

export function ThemeToggle({ t }: { t: Content }) {
  const { theme, toggle } = useTheme();
  const label = theme === 'dark' ? t.nav.toLight : t.nav.toDark;

  return (
    <button
      type='button'
      onClick={toggle}
      aria-label={label}
      title={label}
      className='grid size-8 place-items-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent'
    >
      <svg
        viewBox='0 0 24 24'
        className='size-4'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        aria-hidden
      >
        {theme === 'dark' ? (
          <>
            <circle cx='12' cy='12' r='4' />
            <path d='M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4' />
          </>
        ) : (
          <path d='M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z' />
        )}
      </svg>
    </button>
  );
}
