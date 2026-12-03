import { useRef } from 'react';
import { SectionTitle } from '@/components/section-title';
import { trackSpotlight } from '@/components/spotlight';
import { ARCHIVE, Content } from '@/content';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

// Las tarjetas se apilan solo si hay alto suficiente; en pantallas chicas fluyen normal.
const STACKING =
  '(min-width: 768px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)';

// Altura de pantalla a partir de la cual una tarjeta pasa a ser la destacada.
const FOCUS_LINE = 0.55;

export function Projects({ t }: { t: Content }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>('.project');

      // Se mide la posición real en cada scroll: las tarjetas sticky no tienen un punto de inicio fijo.
      const update = () => {
        const line = window.innerHeight * FOCUS_LINE;
        const tops = cards.map((card) => card.getBoundingClientRect().top);
        const active = tops.reduce(
          (last, top, i) => (top <= line ? i : last),
          -1,
        );
        const stacking = window.matchMedia(STACKING).matches;

        cards.forEach((card, i) => {
          card.classList.toggle('is-active', i === active);
          // Las tarjetas ya tapadas se achican apenas, para dar profundidad.
          let covered = 0;
          if (stacking && i < cards.length - 1) {
            const rest = parseFloat(getComputedStyle(cards[i + 1]).top);
            covered = gsap.utils.clamp(
              0,
              1,
              (line - tops[i + 1]) / (line - rest),
            );
          }
          gsap.set(card.firstElementChild, {
            scale: 1 - covered * (0.08 - i * 0.01),
          });
        });
      };

      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: update,
        onRefresh: update,
      });

      const mm = gsap.matchMedia();
      mm.add(STACKING, () => {
        cards.forEach((card) => {
          gsap.fromTo(
            card.querySelector('.year'),
            { yPercent: 35 },
            {
              yPercent: -25,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'top top',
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
    <section ref={ref} id='projects' className='shell scroll-mt-16 py-24'>
      <SectionTitle index='02'>{t.projects.title}</SectionTitle>
      <ul className='space-y-6 md:space-y-16'>
        {t.projects.items.map((project, i) => (
          <li
            key={project.name}
            className='project stack-card'
            style={{ '--offset': `${i * 14}px` } as React.CSSProperties}
          >
            <article
              onPointerMove={trackSpotlight}
              className='spotlight card relative flex min-h-[20rem] origin-top flex-col justify-between gap-10 overflow-hidden rounded-3xl border border-line bg-panel p-7 md:min-h-[24rem] md:p-12'
            >
              <span
                aria-hidden
                className='year text-outline pointer-events-none absolute -bottom-6 right-4 hidden font-bold  leading-none tracking-tighter md:block md:text-[13rem]'
              >
                {project.year}
              </span>
              <div className='relative flex justify-between gap-4 font-mono text-xs text-mist'>
                <span>{project.kind}</span>
                <span>
                  {String(i + 1).padStart(2, '0')} /{' '}
                  {String(t.projects.items.length).padStart(2, '0')}
                </span>
              </div>
              <div className='relative'>
                <h3 className='max-w-3xl text-4xl font-medium leading-none tracking-tighter md:text-7xl'>
                  {project.name}
                </h3>
                <p className='mt-5 max-w-lg text-mist md:text-lg'>
                  {project.description}
                </p>
                <p className='mt-2 font-mono text-xs text-mist'>
                  {project.year}
                </p>
                {project.links.length > 0 && (
                  <div className='mt-6 flex flex-wrap gap-3'>
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target='_blank'
                        rel='noreferrer'
                        className='btn'
                      >
                        {link.label || t.projects.visit} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>

      <div className='reveal mt-28'>
        <h3 className='mb-4 font-mono text-xs uppercase tracking-[0.3em] text-mist'>
          {t.projects.archive}
        </h3>
        <ul>
          {ARCHIVE.map((item) => (
            <li key={item.name} className='border-t border-line last:border-b'>
              <a
                href={item.url}
                target='_blank'
                rel='noreferrer'
                className='group flex items-center justify-between gap-4 py-5'
              >
                <span className='text-xl tracking-tight transition-all duration-300 group-hover:translate-x-3 group-hover:text-accent md:text-3xl'>
                  {item.name}
                </span>
                <span className='font-mono text-xs text-mist'>
                  {item.year} ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
