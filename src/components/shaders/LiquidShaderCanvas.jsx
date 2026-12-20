import React, { useRef, useEffect } from 'react';

export default function LiquidShaderCanvas({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let time = 0;
    let mouse = { x: 0.5, y: 0.5 };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) / rect.width;
      mouse.y = (e.clientY - rect.top) / rect.height;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const resize = () => {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      time += 0.03;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Deep Reishi / Coffee Liquid Gradient background
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#1A0C08');
      grad.addColorStop(0.5, '#2D160E');
      grad.addColorStop(1, '#0F0604');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Wave 1 - Dark Coffee Liquid Ripple
      ctx.beginPath();
      ctx.moveTo(0, h * 0.5);
      for (let x = 0; x <= w; x += 10) {
        const dx = (x / w) - mouse.x;
        const dist = Math.abs(dx);
        const mouseEffect = Math.exp(-dist * 5) * 25 * Math.sin(time * 3);
        const y = h * 0.45 + Math.sin(x * 0.015 + time) * 15 + Math.cos(x * 0.008 - time * 0.7) * 10 + mouseEffect;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();

      const waveGrad1 = ctx.createLinearGradient(0, 0, 0, h);
      waveGrad1.addColorStop(0, 'rgba(212, 175, 55, 0.25)');
      waveGrad1.addColorStop(1, 'rgba(61, 28, 6, 0.9)');
      ctx.fillStyle = waveGrad1;
      ctx.fill();

      // Wave 2 - Golden Reishi Aura Wave
      ctx.beginPath();
      ctx.moveTo(0, h * 0.6);
      for (let x = 0; x <= w; x += 10) {
        const y = h * 0.55 + Math.sin(x * 0.02 - time * 1.3) * 18 + Math.sin(x * 0.005 + time * 0.8) * 12;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();

      const waveGrad2 = ctx.createLinearGradient(0, 0, 0, h);
      waveGrad2.addColorStop(0, 'rgba(230, 194, 128, 0.35)');
      waveGrad2.addColorStop(1, 'rgba(18, 8, 5, 0.95)');
      ctx.fillStyle = waveGrad2;
      ctx.fill();

      // Floating golden oil bubbles / Reishi spores
      for (let i = 0; i < 15; i++) {
        const bx = (Math.sin(i * 99 + time * 0.5) * 0.5 + 0.5) * w;
        const by = (Math.cos(i * 33 + time * 0.3) * 0.4 + 0.6) * h;
        const radius = (Math.sin(time + i) * 2 + 4);

        ctx.beginPath();
        ctx.arc(bx, by, radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 215, 0, 0.4)';
        ctx.shadowColor = '#FFD700';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className={`relative w-full h-full min-h-[220px] rounded-2xl overflow-hidden border border-gold-500/30 ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
    </div>
  );
}
