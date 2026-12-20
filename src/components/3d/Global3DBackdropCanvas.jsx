import React, { useRef, useEffect } from 'react';

// Background Color Interpolation map per section
const SECTION_BG_COLORS = {
  hero: 'from-[#120805] via-[#1A0D08] to-[#110704]',
  stage3d: 'from-[#1B0E09] via-[#2A150D] to-[#150A05]',
  showcase: 'from-[#220F08] via-[#1C0A05] to-[#120603]',
  reto: 'from-[#2C1109] via-[#39150B] to-[#1A0804]',
  guia: 'from-[#341A08] via-[#281305] to-[#150903]',
  roi: 'from-[#0A1A10] via-[#122A1B] to-[#08120B]',
  catalogo: 'from-[#0F0805] via-[#1B0E08] to-[#0A0503]'
};

export default function Global3DBackdropCanvas({ activeSection = 'hero' }) {
  const bgGradient = SECTION_BG_COLORS[activeSection] || SECTION_BG_COLORS.hero;
  const parallaxCanvasRef = useRef(null);

  // High Performance Parallax Engine (Throttled & Mobile Optimized)
  useEffect(() => {
    // Disable heavy canvas rendering loop on mobile for maximum 120fps smoothness
    if (window.innerWidth < 768) return;

    const canvas = parallaxCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    let animationFrameId;

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let isDirty = true; // Only render when mouse moves or scroll updates

    const coffeeBgImg = new Image();
    coffeeBgImg.src = './coffee_bg.png';
    coffeeBgImg.onload = () => { isDirty = true; };

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      isDirty = true;
    };

    const handleScroll = () => {
      isDirty = true;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      isDirty = true;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const renderParallax = () => {
      if (isDirty) {
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;
        const scrollY = window.scrollY || 0;

        // Check if mouse lerp settled
        if (Math.abs(targetMouseX - mouseX) < 0.001 && Math.abs(targetMouseY - mouseY) < 0.001) {
          isDirty = false;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Watermark Wallpaper
        if (coffeeBgImg.complete && coffeeBgImg.naturalWidth > 0) {
          ctx.save();
          ctx.globalAlpha = 0.10;

          const bgOffsetX = mouseX * 15;
          const bgOffsetY = (mouseY * 15) - (scrollY * 0.05);

          const imgRatio = coffeeBgImg.naturalWidth / coffeeBgImg.naturalHeight;
          const canvasRatio = canvas.width / canvas.height;
          let drawW, drawH;

          if (canvasRatio > imgRatio) {
            drawW = canvas.width + 60;
            drawH = drawW / imgRatio;
          } else {
            drawH = canvas.height + 60;
            drawW = drawH * imgRatio;
          }

          const drawX = (canvas.width - drawW) / 2 + bgOffsetX;
          const drawY = (canvas.height - drawH) / 2 + bgOffsetY;

          ctx.drawImage(coffeeBgImg, drawX, drawY, drawW, drawH);
          ctx.restore();
        }
      }

      animationFrameId = requestAnimationFrame(renderParallax);
    };

    renderParallax();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Background Gradient Lerp per section */}
      <div className={`absolute inset-0 bg-gradient-to-b ${bgGradient} transition-colors duration-1000 ease-out opacity-95`} />

      {/* GPU Accelerated Canvas */}
      <canvas ref={parallaxCanvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0 hidden md:block" />

      {/* Lightweight Radial Gold Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[radial-gradient(circle_at_center,rgba(212,163,66,0.12),transparent_70%)] pointer-events-none" />
    </div>
  );
}
