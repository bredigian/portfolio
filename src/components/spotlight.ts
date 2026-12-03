import { PointerEvent } from 'react';

// Guarda la posición del puntero para el brillo de las tarjetas (.spotlight).
export function trackSpotlight(e: PointerEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - box.top}px`);
}
