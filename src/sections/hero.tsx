import { useRef } from 'react';
import { Content } from '@/content';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

export function Hero({ t }: { t: Content }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('.hero-letter', {
          yPercent: 110,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.035,
          // El recorte solo hace falta durante la entrada; después cortaría el brillo.
          onComplete: () => void gsap.set('.hero-line', { clipPath: 'none' }),
        });
        gsap.from('.hero-fade', {
          opacity: 0,
          y: 16,
          filter: 'blur(6px)',
          duration: 0.9,
          delay: 0.5,
          stagger: 0.12,
        });

        // Parallax: cada capa se mueve a distinta velocidad.
        const scrub = {
          trigger: ref.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        };
        gsap.to('.layer-grid', {
          yPercent: 25,
          ease: 'none',
          scrollTrigger: scrub,
        });
        gsap.to('.layer-orb', {
          yPercent: 70,
          scale: 1.3,
          ease: 'none',
          scrollTrigger: scrub,
        });
        gsap.to('.line-0', {
          xPercent: -8,
          ease: 'none',
          scrollTrigger: scrub,
        });
        gsap.to('.line-1', { xPercent: 8, ease: 'none', scrollTrigger: scrub });
        gsap.to('.hero-body', {
          yPercent: -12,
          opacity: 0.15,
          ease: 'none',
          scrollTrigger: scrub,
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id='top'
      className='relative flex min-h-svh items-center overflow-hidden'
    >
      <div aria-hidden className='layer-grid grid-bg absolute inset-0' />
      <div
        aria-hidden
        className='layer-orb absolute -right-40 top-10 size-[34rem] animate-pulse-glow rounded-full bg-accent/20 blur-[120px]'
      />
      <div className='hero-body shell relative pb-20 pt-28'>
        <p className='hero-fade mb-6 flex items-center gap-3 font-mono text-xs text-mist'>
          <span className='size-2 rounded-full bg-accent shadow-glow' />
          {t.hero.role} · {t.hero.location}
        </p>
        <p className='hero-fade mb-4 text-2xl font-medium tracking-tight md:text-4xl'>
          Gianluca Bredice Vivarelli
        </p>
        <h1 className='text-[clamp(3.5rem,14vw,11rem)] font-medium leading-[0.9] tracking-tighter'>
          <span className='sr-only'>{t.hero.lines.join(' ')}</span>
          {t.hero.lines.map((line, i) => (
            <span
              key={line}
              aria-hidden
              className={`hero-line line-${i} block whitespace-nowrap py-[0.04em] [clip-path:inset(0_-100vw)] ${
                i === 1 ? 'text-glow text-accent' : ''
              }`}
            >
              {line.split('').map((char, j) => (
                <span
                  key={j}
                  className='hero-letter inline-block whitespace-pre'
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className='hero-fade mt-8 max-w-md text-lg text-mist md:text-xl'>
          {t.hero.intro}
        </p>
        <div className='hero-fade mt-10 flex flex-wrap gap-3'>
          <a href='#projects' className='btn btn-solid'>
            {t.hero.cta}
          </a>
          <a href={t.cvUrl} target='_blank' rel='noreferrer' className='btn'>
            {t.hero.cv} ↓
          </a>
        </div>
      </div>
      <span
        aria-hidden
        className='hero-fade absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.4em] text-mist'
      >
        {t.hero.scroll}
      </span>
    </section>
  );
}
