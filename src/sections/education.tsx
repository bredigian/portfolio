import { SectionTitle } from '@/components/section-title';
import { trackSpotlight } from '@/components/spotlight';
import { Content } from '@/content';

export function Education({ t }: { t: Content }) {
  return (
    <section className='shell py-24'>
      <SectionTitle index='04'>{t.education.title}</SectionTitle>
      <ul className='grid gap-4 md:grid-cols-3'>
        {t.education.items.map((item) => (
          <li key={item.name} className='reveal'>
            <article
              onPointerMove={trackSpotlight}
              className='spotlight relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-line bg-panel p-6'
            >
              <p className='font-mono text-xs text-accent'>{item.period}</p>
              <h3 className='text-xl font-medium tracking-tight'>
                {item.name}
              </h3>
              <p className='text-mist'>{item.place}</p>
              {item.url && (
                <a
                  href={item.url}
                  target='_blank'
                  rel='noreferrer'
                  className='relative mt-auto font-mono text-xs underline-offset-4 hover:text-accent hover:underline'
                >
                  {t.education.certificate} ↗
                </a>
              )}
            </article>
          </li>
        ))}
      </ul>
      <p className='reveal mt-8 font-mono text-xs text-mist'>
        {t.education.languages}
      </p>
    </section>
  );
}
