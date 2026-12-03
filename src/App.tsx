import { useRef } from 'react';
import { CursorGlow } from '@/components/cursor-glow';
import { Header } from '@/components/header';
import { Content } from '@/content';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { useLang } from '@/lib/use-lang';
import { useSmoothScroll } from '@/lib/use-smooth-scroll';
import { Contact } from '@/sections/contact';
import { Education } from '@/sections/education';
import { Experience } from '@/sections/experience';
import { Hero } from '@/sections/hero';
import { Manifesto } from '@/sections/manifesto';
import { Projects } from '@/sections/projects';
import { Stack } from '@/sections/stack';

function Page({ t }: { t: Content }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.set('.reveal', { opacity: 0, y: 32, filter: 'blur(6px)' });
        ScrollTrigger.batch('.reveal', {
          start: 'top 88%',
          once: true,
          onEnter: (els) =>
            gsap.to(els, {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.8,
              stagger: 0.08,
              ease: 'power3.out',
            }),
        });
      });
      // Recalcula posiciones cuando terminan de cargar las fuentes.
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className='relative z-10'>
      <main>
        <Hero t={t} />
        <Manifesto t={t} />
        <Experience t={t} />
        <Projects t={t} />
        <Stack t={t} />
        <Education t={t} />
      </main>
      <Contact t={t} />
    </div>
  );
}

export default function App() {
  const { lang, t, toggle } = useLang();
  useSmoothScroll();

  useGSAP(() => {
    gsap.to('.progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: true },
    });
  });

  return (
    <>
      <CursorGlow />
      <Header t={t} lang={lang} onToggleLang={toggle} />
      {/* La key remonta la página al cambiar de idioma y reinicia las animaciones. */}
      <Page key={lang} t={t} />
    </>
  );
}
