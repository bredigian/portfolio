import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

// Halo que sigue al puntero. Solo en dispositivos con mouse.
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(
      '(pointer: fine) and (prefers-reduced-motion: no-preference)',
      () => {
        const x = gsap.quickTo(ref.current, 'x', {
          duration: 0.8,
          ease: 'power3',
        });
        const y = gsap.quickTo(ref.current, 'y', {
          duration: 0.8,
          ease: 'power3',
        });
        const move = (e: PointerEvent) => {
          gsap.to(ref.current, {
            opacity: 1,
            duration: 0.4,
            overwrite: 'auto',
          });
          x(e.clientX);
          y(e.clientY);
        };
        window.addEventListener('pointermove', move);
        return () => window.removeEventListener('pointermove', move);
      },
    );
  });

  return (
    <div
      ref={ref}
      aria-hidden
      className='pointer-events-none fixed left-0 top-0 z-0 -ml-[300px] -mt-[300px] size-[600px] rounded-full opacity-0'
      style={{
        background:
          'radial-gradient(circle, rgb(var(--accent) / 0.09), transparent 65%)',
      }}
    />
  );
}
