/**
 * Immersive Motion Engine — ParticlesEngine
 * High-performance particle system with:
 * - Throttled RAF (30fps cap)
 * - Visibility API pause
 * - Responsive particle count
 * - Connection lines (constellation effect)
 * - Scroll-reactive dispersal
 * - Mouse repulsion
 *
 * Replaces ParticlesCanvas.
 */
import React, { useEffect, useRef, useCallback } from 'react';
import { useMotionContext } from '../motion/MotionProvider';
import { PARTICLES } from '../motion/constants';

const lerp = (a, b, t) => a + (b - a) * t;

export const ParticlesEngine = () => {
  const canvasRef = useRef(null);
  const { isMobile, prefersReducedMotion, scrollState } = useMotionContext();

  // Use the appropriate config
  const config = isMobile ? PARTICLES.mobile : PARTICLES.desktop;

  const animationRef = useRef(null);
  const lastFrameTime = useRef(0);
  const isPageVisible = useRef(true);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const scrollVelocityRef = useRef(0);

  // Track scroll velocity
  useEffect(() => {
    scrollVelocityRef.current = scrollState.velocity;
  }, [scrollState.velocity]);

  const setupAndRender = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // ─── Particle Pool ──────────────────────────────────────────────
    const particles = [];
    const colors = [
      { r: 212, g: 163, b: 66 },  // Gold
      { r: 211, g: 47, b: 47 },   // Red
      { r: 197, g: 168, b: 128 }, // Brushed Gold
      { r: 92, g: 37, b: 24 },    // Reishi Brown
    ];

    for (let i = 0; i < config.count; i++) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.5 + 0.8,
        color,
        alpha: Math.random() * 0.35 + 0.1,
        speedY: Math.random() * 0.35 + 0.1,
        speedX: (Math.random() - 0.5) * 0.15,
        pulseOffset: Math.random() * Math.PI * 2,
        baseAlpha: Math.random() * 0.35 + 0.1,
      });
    }

    // ─── Event Handlers ─────────────────────────────────────────────
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleVisibility = () => {
      isPageVisible.current = !document.hidden;
      if (isPageVisible.current && !animationRef.current) {
        animationRef.current = requestAnimationFrame(render);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    // ─── Render Loop (throttled) ────────────────────────────────────
    const frameInterval = 1000 / config.maxFPS;

    const render = (timestamp) => {
      // Throttle to target FPS
      const elapsed = timestamp - lastFrameTime.current;
      if (elapsed < frameInterval) {
        animationRef.current = requestAnimationFrame(render);
        return;
      }
      lastFrameTime.current = timestamp - (elapsed % frameInterval);

      // Pause when tab is hidden
      if (!isPageVisible.current) {
        animationRef.current = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const time = timestamp * 0.001;
      const scrollVel = scrollVelocityRef.current;

      // ─── Update & Draw Particles ──────────────────────────────────
      particles.forEach((p) => {
        // Movement
        p.y -= p.speedY + scrollVel * 0.02; // Accelerate with scroll
        p.x += p.speedX;

        // Pulse alpha
        p.alpha = p.baseAlpha + Math.sin(time * 1.5 + p.pulseOffset) * 0.08;

        // Scroll dispersal — particles scatter with fast scrolling
        if (scrollVel > 10) {
          p.x += (Math.random() - 0.5) * scrollVel * 0.05;
          p.y += (Math.random() - 0.5) * scrollVel * 0.03;
        }

        // Wrap around edges
        if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        // Mouse repulsion
        const dx = mouseRef.current.x - p.x;
        const dy = mouseRef.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          const force = (100 - dist) / 100;
          p.x -= (dx / dist) * force * 1.5;
          p.y -= (dy / dist) * force * 1.5;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${Math.max(0.05, Math.min(0.5, p.alpha))})`;
        ctx.fill();
      });

      // ─── Connection Lines (constellation effect) ──────────────────
      if (!isMobile && particles.length < 80) {
        ctx.lineWidth = 0.5;
        ctx.strokeStyle = 'rgba(212, 163, 66, 0.12)';
        ctx.beginPath();
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            if (Math.abs(dx) < config.connectionRadius && Math.abs(dy) < config.connectionRadius) {
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < config.connectionRadius) {
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
              }
            }
          }
        }
        ctx.stroke();
      }

      animationRef.current = requestAnimationFrame(render);
    };

    animationRef.current = requestAnimationFrame(render);

    // ─── Cleanup ────────────────────────────────────────────────────
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [config, isMobile, prefersReducedMotion]);

  useEffect(() => {
    const cleanup = setupAndRender();
    return cleanup;
  }, [setupAndRender]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-75"
      aria-hidden="true"
    />
  );
};

export default ParticlesEngine;
