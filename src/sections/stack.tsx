import { useRef } from 'react';
import { SectionTitle } from '@/components/section-title';
import { Content, STACK } from '@/content';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

export function Stack({ t }: { t: Content }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Cada fila se desplaza con el scroll, alternando la dirección.
        gsap.utils.toArray<HTMLElement>('.marquee').forEach((row, i) => {
          const [from, to] = i % 2 === 0 ? [0, -30] : [-30, 0];
          gsap.fromTo(
            row,
            { xPercent: from },
            {
              xPercent: to,
              ease: 'none',
              scrollTrigger: {
                trigger: ref.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            },
          );
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id='stack'
      className='scroll-mt-16 overflow-hidden py-24'
    >
      <div className='shell'>
        <SectionTitle index='03'>{t.stack.title}</SectionTitle>
      </div>
      <div className='space-y-3'>
        {STACK.map((row, i) => (
          <ul
            key={i}
            className='marquee flex w-max gap-3 motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:px-6'
          >
            {/* La lista se repite para que la cinta nunca quede vacía. */}
            {[0, 1, 2].map((copy) =>
              row.map((skill) => (
                <li
                  key={skill + copy}
                  aria-hidden={copy > 0}
                  className={`chip ${copy > 0 ? 'motion-reduce:hidden' : ''}`}
                >
                  {skill}
                </li>
              )),
            )}
          </ul>
        ))}
      </div>
    </section>
  );
}
