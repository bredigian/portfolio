import { useRef } from 'react';
import { SectionTitle } from '@/components/section-title';
import { Content } from '@/content';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap';

export function Experience({ t }: { t: Content }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('.timeline-line', {
          scaleY: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline',
            start: 'top 70%',
            end: 'bottom 70%',
            scrub: true,
          },
        });
        gsap.utils.toArray<HTMLElement>('.job').forEach((job) => {
          const dot = job.querySelector('.dot')!;
          dot.classList.add('dot-off');
          ScrollTrigger.create({
            trigger: job,
            start: 'top 70%',
            onEnter: () => dot.classList.remove('dot-off'),
            onLeaveBack: () => dot.classList.add('dot-off'),
          });
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id='experience' className='shell scroll-mt-16 py-24'>
      <SectionTitle index='01'>{t.experience.title}</SectionTitle>
      <ol className='timeline relative pl-8 md:pl-12'>
        <span
          aria-hidden
          className='absolute inset-y-0 left-[5px] w-px bg-line'
        />
        <span
          aria-hidden
          className='timeline-line absolute inset-y-0 left-[5px] w-px origin-top bg-accent shadow-glow'
        />
        {t.experience.items.map((job) => (
          <li
            key={job.role + job.period}
            className='job relative grid gap-4 pb-20 last:pb-0 md:grid-cols-[1fr_1.4fr] md:gap-12'
          >
            <span
              aria-hidden
              className='dot absolute -left-8 top-2 size-[11px] rounded-full border border-accent bg-accent shadow-glow md:-left-12'
            />
            <div className='reveal'>
              <p className='font-mono text-xs text-mist'>{job.period}</p>
              <h3 className='mt-3 text-2xl font-medium tracking-tight md:text-3xl'>
                {job.role}
              </h3>
              <p className='text-xl text-accent'>{job.company}</p>
            </div>
            <ul className='space-y-3 text-mist'>
              {job.points.map((point) => (
                <li
                  key={point}
                  className='reveal border-b border-line pb-3 leading-relaxed'
                >
                  {point}
                </li>
              ))}
              {job.contributions && (
                <li className='reveal leading-relaxed text-paper'>
                  {job.contributions}
                </li>
              )}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
