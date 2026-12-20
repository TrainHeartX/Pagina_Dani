/**
 * PageTransition — Cortina de transición entre secciones
 * Técnica GTA VI: cortina negra que barre la pantalla al cambiar de vista
 *
 * Uso:
 *   <PageTransition trigger={selectedCategory} />
 *
 * Cada vez que `trigger` cambia, la cortina entra (de abajo), espera 200ms
 * y luego sube (revelando el nuevo contenido).
 */
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function PageTransition({ trigger }) {
  const curtainRef = useRef(null);
  const isFirst    = useRef(true);

  useEffect(() => {
    // Omite la primera renderización (la Presentación ya tiene su propia cortina)
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    if (!curtainRef.current) return;

    const el = curtainRef.current;
    // Resetea posición
    gsap.set(el, { yPercent: 100, display: 'block' });

    const tl = gsap.timeline();
    // Cortina sube cubriendo la pantalla
    tl.to(el, { yPercent: 0, duration: 0.45, ease: 'power4.in' })
    // Breve pausa mientras el nuevo contenido carga
    .to(el, { yPercent: -100, duration: 0.55, ease: 'power4.out', delay: 0.1 })
    .set(el, { display: 'none' });
  }, [trigger]);

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9990,
        background: 'linear-gradient(180deg, #030201 0%, #0A0603 100%)',
        display: 'none',
        pointerEvents: 'none',
        willChange: 'transform',
      }}
    />
  );
}
