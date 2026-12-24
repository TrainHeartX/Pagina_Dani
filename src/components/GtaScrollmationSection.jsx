/**
 * GtaScrollmationSection — Inspirado directamente en el sistema de
 * "Side Character Scrollmation" de rockstargames.com/VI
 * 
 * Técnica usada en el sitio real:
 *   • Un elemento (imagen/card) queda PINNED en pantalla
 *   • Mientras el usuario scrollea, el contenido del lado derecho fluye
 *   • La imagen lateral hace autoAlpha 0→1→0 con el progreso del scroll
 *   • La imagen de fondo hace scale 1→1.1 (zoom lento)
 *   • pinSpacing: false para que los paneles se superpongan
 * 
 * Adaptado para el Reto de 7 Días de Anderson Daniel Ballen
 */
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * @param {Object} props
 * @param {string} [props.stickyImage] — URL de imagen única
 * @param {Array<string>} [props.stickyImages] — Lista de URLs de imágenes para transición crossfade
 * @param {string} props.title — Título de la sección
 * @param {string} props.subtitle — Subtítulo
 * @param {Array}  props.panels — [{day, title, description, icon, color}]
 * @param {string} props.accentColor — Color de acento (css color)
 */
export default function GtaScrollmationSection({
  stickyImage,
  stickyImages,
  title = 'El Reto de 7 Días',
  subtitle = 'Una transformación real, día a día',
  panels = [],
  accentColor = '#D4A342',
}) {
  const [activeDayIndex, setActiveDayIndex] = React.useState(0);
  const sectionRef = useRef(null);
  const stickyColRef = useRef(null);
  const stickyImg1Ref = useRef(null);
  const stickyImg2Ref = useRef(null);
  const overlayRef = useRef(null);
  const titleRef = useRef(null);
  const panelsContainerRef = useRef(null);
  const panelRefs = useRef([]);

  const imageList = stickyImages && stickyImages.length > 0 
    ? stickyImages 
    : [stickyImage || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&auto=format&fit=crop&q=80'];

  useEffect(() => {
    if (!sectionRef.current || !stickyColRef.current) return;

    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      const stickyCol = stickyColRef.current;

      // ── 1. Asegurar visibilidad limpia dentro de la sección ──
      gsap.set(stickyCol, { autoAlpha: 1 });

      // ── 2. Zoom suave de las imágenes de fondo durante el recorrido ─────────
      const imgs = [stickyImg1Ref.current, stickyImg2Ref.current].filter(Boolean);
      if (imgs.length > 0) {
        gsap.fromTo(
          imgs,
          { scale: 1 },
          {
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 2,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // ── 2b. Transición Cruzada (Crossfade Dissolve) si hay 2 imágenes ──
      if (stickyImg2Ref.current) {
        gsap.fromTo(
          stickyImg2Ref.current,
          { opacity: 0 },
          {
            opacity: 1,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: section,
              start: 'top 30%',
              end: 'center 45%',
              scrub: 1.2,
            },
          }
        );
      }

      // ── 3. Overlay sutil constante para legibilidad ─────────────────────
      if (overlayRef.current) {
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0.4 },
          {
            opacity: 0.75,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 1.5,
            },
          }
        );
      }

      // ── 4. Título y Letras: Permanecen totalmente visibles en el módulo ──
      if (titleRef.current) {
        gsap.set(titleRef.current, { autoAlpha: 1, y: 0 });
      }

      // ── 5. Cada panel del lado derecho: animación y tracking del día activo ──
      panelRefs.current.forEach((panel, i) => {
        if (!panel) return;

        gsap.fromTo(
          panel,
          { autoAlpha: 0, y: 80 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Actualizar día activo en la columna lateral sticky conforme se scrollea
        ScrollTrigger.create({
          trigger: panel,
          start: 'top 65%',
          end: 'bottom 35%',
          onEnter: () => setActiveDayIndex(i),
          onEnterBack: () => setActiveDayIndex(i),
        });

        // Línea de progreso de cada día
        const line = panel.querySelector('.day-line');
        if (line) {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: panel,
                start: 'top 75%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [panels.length, imageList.length]);

  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col lg:flex-row w-full overflow-x-clip"
    >
      {/* ── Columna izquierda (sticky top-0 en desktop lg+, apilada en móvil/tablet) ── */}
      <div
        ref={stickyColRef}
        className="relative lg:sticky lg:top-0 w-full lg:w-[45%] min-h-[60vh] lg:h-screen flex-shrink-0 overflow-hidden z-10"
      >
        {/* Imagen de fondo con zoom y soporte de crossfade */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            ref={stickyImg1Ref}
            src={imageList[0]}
            alt={title}
            className="w-full h-full object-cover absolute inset-0"
            style={{ transformOrigin: 'center center' }}
          />
          {imageList[1] && (
            <img
              ref={stickyImg2Ref}
              src={imageList[1]}
              alt={`${title} - Fase 2`}
              className="w-full h-full object-cover absolute inset-0 opacity-0"
              style={{ transformOrigin: 'center center' }}
            />
          )}
          {/* Overlay oscuro animado */}
          <div
            ref={overlayRef}
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, rgba(30,15,11,0.75) 0%, rgba(30,15,11,0.35) 100%)' }}
          />
          {/* Gradiente lateral para blend con el contenido */}
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-r from-transparent to-[#150B07]/80 hidden lg:block" />
        </div>

        {/* Título flotante sobre la imagen */}
        <div
          ref={titleRef}
          className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center"
          style={{ zIndex: 3 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-4"
            style={{ borderColor: `${accentColor}40`, background: `${accentColor}15` }}
          >
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em]"
              style={{ color: accentColor }}
            >Scrollmation</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white leading-tight drop-shadow-2xl mb-3">
            {title}
          </h2>
          <p className="text-base text-white/70 font-light max-w-xs">
            {subtitle}
          </p>
          <div className="mt-6 animate-bounce">
            <svg className="w-6 h-6 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* Corner accents GTA VI */}
        <div className="absolute top-4 left-4 z-10 pointer-events-none">
          <div style={{ width: 24, height: 1, background: accentColor, opacity: 0.7 }} />
          <div style={{ width: 1, height: 24, background: accentColor, opacity: 0.7, marginTop: -1 }} />
        </div>
        <div className="absolute top-4 right-4 z-10 pointer-events-none">
          <div style={{ width: 24, height: 1, background: accentColor, opacity: 0.7, marginLeft: 'auto' }} />
          <div style={{ width: 1, height: 24, background: accentColor, opacity: 0.7, marginTop: -1, marginLeft: 'auto' }} />
        </div>
        <div className="absolute bottom-4 left-4 z-10 pointer-events-none">
          <div style={{ width: 1, height: 24, background: accentColor, opacity: 0.5 }} />
          <div style={{ width: 24, height: 1, background: accentColor, opacity: 0.5 }} />
        </div>

        {/* Scanlines overlay */}
        <div
          className="absolute inset-0 z-10 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,1) 2px, rgba(0,0,0,1) 4px)',
          }}
        />

        {/* Número de día actual (decorativo) */}
        <div className="absolute bottom-6 left-4 sm:left-6 pointer-events-none" style={{ zIndex: 3 }}>
          <span className="font-serif font-bold leading-none select-none transition-all duration-500"
            style={{ fontSize: 'clamp(56px, 14vw, 130px)', color: `${accentColor}18`, WebkitTextStroke: `1px ${accentColor}30` }}
          >{panels[activeDayIndex]?.day || (activeDayIndex + 1)}</span>
        </div>

        {/* Panel counter bottom-right */}
        <div className="absolute bottom-6 right-6 z-10">
          <span className="text-[10px] font-black uppercase tracking-widest"
            style={{ color: `${accentColor}60` }}>{panels.length} Días de Reto</span>
        </div>
      </div>

      {/* ── Columna derecha (fluye mientras la izquierda está pinned) ── */}
      <div
        ref={panelsContainerRef}
        className="flex-1 flex flex-col"
        style={{ zIndex: 1, background: 'linear-gradient(180deg, #150B07 0%, #1E0F0B 100%)' }}
      >
        {panels.map((panel, i) => (
          <div
            key={i}
            ref={(el) => { panelRefs.current[i] = el; }}
            className="min-h-[60vh] lg:min-h-screen flex flex-col justify-center px-5 sm:px-8 lg:px-16 py-16 lg:py-24 relative"
          >
            {/* Línea vertical de progreso */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-white/5">
              <div
                className="day-line absolute top-0 left-0 w-full bg-gradient-to-b"
                style={{
                  background: `linear-gradient(180deg, ${accentColor}, transparent)`,
                  height: '60%',
                  transformOrigin: 'top',
                }}
              />
            </div>

            {/* Número del día */}
            <div className="flex items-center gap-4 mb-6">
              <div
                className="flex items-center justify-center w-16 h-16 rounded-2xl text-2xl font-black font-serif border-2 shrink-0"
                style={{
                  background: `${accentColor}15`,
                  borderColor: `${accentColor}40`,
                  color: accentColor,
                }}
              >
                {panel.day || i + 1}
              </div>
              <div className="h-px flex-1 opacity-20" style={{ background: accentColor }} />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/30">
                Día {panel.day || i + 1}
              </span>
            </div>

            {/* Ícono y título */}
            {panel.icon && (
              <div className="text-5xl mb-4 inline-flex items-center justify-center w-20 h-20 rounded-2xl"
                style={{ background: `${accentColor}12`, border: `1px solid ${accentColor}30` }}>
                {panel.icon}
              </div>
            )}
            <h3 className="font-serif font-black text-white mb-5 leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>
              {panel.title}
            </h3>

            {/* Descripción con border-left */}
            <p className="text-base md:text-lg leading-relaxed max-w-lg mb-8 pl-4 border-l-2"
              style={{ color: 'rgba(255,255,255,0.65)', borderColor: `${accentColor}50` }}>
              {panel.description}
            </p>

            {/* Tags / badges */}
            {panel.tags && panel.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {panel.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="px-3 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider transition-all duration-300 hover:scale-105"
                    style={{
                      background: `${accentColor}20`, color: accentColor,
                      border: `1px solid ${accentColor}40`,
                      boxShadow: `0 0 12px ${accentColor}15`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Bottom panel number decoration */}
            <div className="absolute bottom-6 right-8 select-none pointer-events-none">
              <span className="font-serif font-black"
                style={{ fontSize: 80, color: `${accentColor}08`, WebkitTextStroke: `1px ${accentColor}12` }}>
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
