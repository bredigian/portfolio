import { useRef } from 'react';
import { Content } from '@/content';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

export function Manifesto({ t }: { t: Content }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '.word',
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 75%',
              end: 'bottom 65%',
              scrub: true,
            },
          },
        );
        gsap.utils.toArray<HTMLElement>('.keyword').forEach((el) => {
          gsap.fromTo(
            el,
            { '--k': 0 },
            {
              '--k': 1,
              scrollTrigger: {
                trigger: el,
                start: 'top 70%',
                end: 'top 45%',
                scrub: true,
              },
            },
          );
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className='shell py-32 md:py-56'>
      <p className='max-w-5xl text-3xl font-medium leading-tight tracking-tight md:text-6xl md:leading-[1.15]'>
        {t.manifesto.split(' ').map((word, i) => {
          const isKey = word.startsWith('*');
          return (
            <span key={i}>
              <span
                className={`word inline-block ${isKey ? 'keyword text-accent' : ''}`}
              >
                {word.split('*').join('')}
              </span>{' '}
            </span>
          );
        })}
      </p>
    </section>
  );
}
