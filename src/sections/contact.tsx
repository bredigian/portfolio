import { FormEvent, useRef, useState } from 'react';
import { Content, EMAIL, SOCIAL } from '@/content';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { ContactPayload, sendEmail } from '@/services/contact';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function Contact({ t }: { t: Content }) {
  const ref = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '.contact-title',
          { scale: 0.6, opacity: 0.1 },
          {
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top bottom',
              end: 'top 25%',
              scrub: true,
            },
          },
        );
      });
    },
    { scope: ref },
  );

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      await sendEmail(Object.fromEntries(new FormData(form)) as ContactPayload);
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      ref={ref}
      id='contact'
      className='relative scroll-mt-16 overflow-hidden pb-8 pt-24'
    >
      <div
        aria-hidden
        className='absolute -bottom-60 left-1/2 size-[40rem] -translate-x-1/2 animate-pulse-glow rounded-full bg-accent/20 blur-[130px]'
      />
      <div className='shell relative'>
        <h2 className='contact-title text-glow text-center text-[clamp(3.5rem,14vw,11rem)] font-medium leading-none tracking-tighter text-accent'>
          {t.contact.title}
        </h2>
        <div className='mt-12 grid gap-12 md:grid-cols-2'>
          <div className='reveal flex flex-col items-start gap-6'>
            <p className='max-w-sm text-xl text-mist'>{t.contact.subtitle}</p>
            <a
              href={`mailto:${EMAIL}`}
              className='break-all text-2xl tracking-tight underline-offset-8 hover:text-accent hover:underline md:text-3xl'
            >
              {EMAIL}
            </a>
            <button
              type='button'
              onClick={copyEmail}
              className='btn'
              aria-live='polite'
            >
              {copied ? t.contact.copied : t.contact.copy}
            </button>
          </div>
          <form onSubmit={onSubmit} className='reveal flex flex-col gap-3'>
            <input
              name='name'
              required
              autoComplete='name'
              placeholder={t.contact.name}
              aria-label={t.contact.name}
              className='field'
            />
            <input
              name='email'
              type='email'
              required
              autoComplete='email'
              placeholder={t.contact.email}
              aria-label={t.contact.email}
              className='field'
            />
            <textarea
              name='message'
              required
              rows={4}
              placeholder={t.contact.message}
              aria-label={t.contact.message}
              className='field resize-none'
            />
            <button
              type='submit'
              disabled={status === 'sending'}
              className='btn btn-solid self-start disabled:opacity-50'
            >
              {status === 'sending' ? t.contact.sending : t.contact.send}
            </button>
            <p
              role='status'
              className={`text-sm ${status === 'error' ? 'text-red-500' : 'text-accent'}`}
            >
              {status === 'success' && t.contact.success}
              {status === 'error' && t.contact.error}
            </p>
          </form>
        </div>
        <div className='mt-16 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 font-mono text-xs text-mist md:flex-row'>
          <span>© {new Date().getFullYear()} Gianluca Bredice Vivarelli</span>
          <ul className='flex flex-wrap justify-center gap-6'>
            {SOCIAL.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target='_blank'
                  rel='noreferrer'
                  className='transition-colors hover:text-accent'
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
