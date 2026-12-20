/**
 * AwwwardsSpatialCanvas3D — Real-Time 3D Perspective WebGL/Canvas Spatial Engine
 * Renders:
 *  - 3D Sacred Golden Rings rotating in 3D space (reactive to mouse tilt & scroll)
 *  - 140 3D Depth Particles (Golden Ganoderma spores & crimson embers) with Z-depth projection
 *  - Warp-Speed Z-axis camera flight whenever the user transitions between Acts
 *  - Dynamic Volumetric Cursor Spotlight & Anamorphic Cinema Vignette
 */
import React, { useEffect, useRef } from 'react';

const ACT_PALETTES = {
  genesis: {
    primary: [212, 163, 66],   // Brushed Gold #D4A342
    secondary: [240, 208, 128], // Champagne Gold #F0D080
    accent: [211, 47, 47],     // Reishi Red #D32F2F
    bgGlow: 'rgba(212, 163, 66, 0.14)',
  },
  elixir: {
    primary: [211, 47, 47],    // Reishi Red #D32F2F
    secondary: [212, 163, 66], // Brushed Gold
    accent: [255, 107, 91],    // Ember Coral
    bgGlow: 'rgba(211, 47, 47, 0.15)',
  },
  lab3d: {
    primary: [240, 208, 128],  // Bio Gold #F0D080
    secondary: [197, 168, 128], // Champagne Sand #C5A880
    accent: [212, 163, 66],
    bgGlow: 'rgba(240, 208, 128, 0.14)',
  },
  boutique: {
    primary: [212, 163, 66],
    secondary: [197, 168, 128],
    accent: [240, 208, 128],
    bgGlow: 'rgba(212, 163, 66, 0.16)',
  },
  imperio: {
    primary: [212, 163, 66],
    secondary: [16, 185, 129], // Emerald USD #10B981
    accent: [240, 208, 128],
    bgGlow: 'rgba(16, 185, 129, 0.12)',
  },
};

export default function AwwwardsSpatialCanvas3D({
  activeActId = 'genesis',
  transitionTrigger = 0,
}) {
  const canvasRef = useRef(null);
  const warpBoostRef = useRef(0);
  const activeActRef = useRef(activeActId);

  useEffect(() => {
    activeActRef.current = activeActId;
  }, [activeActId]);

  // Trigger warp-speed camera flight on Act transition
  useEffect(() => {
    if (transitionTrigger > 0) {
      warpBoostRef.current = 28;
    }
  }, [transitionTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let animId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    // Mouse tracking with smooth lerp
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let pointerScreenX = width * 0.5;
    let pointerScreenY = height * 0.5;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX / width - 0.5) * 2;
      targetMouseY = (e.clientY / height - 0.5) * 2;
      pointerScreenX = e.clientX;
      pointerScreenY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // 3D Spores / Stars in Z-space (Balanced for 60-120fps fluid smoothness)
    const isMobile = width < 768;
    const PARTICLE_COUNT = isMobile ? 30 : 65;
    const DEPTH = 1200;
    const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      x: (Math.random() - 0.5) * 1800,
      y: (Math.random() - 0.5) * 1200,
      z: Math.random() * DEPTH + 50,
      baseSize: Math.random() * 2.0 + 0.8,
      colorType: i % 5 === 0 ? 'accent' : i % 2 === 0 ? 'primary' : 'secondary',
      phase: Math.random() * Math.PI * 2,
    }));

    let time = 0;

    const project3D = (x, y, z, camX, camY) => {
      const fov = 520;
      const safeZ = Math.max(20, z);
      const scale = fov / safeZ;
      return {
        sx: width * 0.5 + (x - camX) * scale,
        sy: height * 0.5 + (y - camY) * scale,
        scale,
      };
    };

    const render = () => {
      if (document.hidden) {
        animId = requestAnimationFrame(render);
        return;
      }
      time += 0.012;
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;
      warpBoostRef.current *= 0.93;

      const palette = ACT_PALETTES[activeActRef.current] || ACT_PALETTES.genesis;
      const [pr, pg, pb] = palette.primary;
      const [sr, sg, sb] = palette.secondary;
      const [ar, ag, ab] = palette.accent;

      ctx.clearRect(0, 0, width, height);

      // 1. Dynamic Volumetric Cursor Spotlight
      const spotGrad = ctx.createRadialGradient(
        pointerScreenX,
        pointerScreenY,
        10,
        pointerScreenX,
        pointerScreenY,
        Math.max(width, height) * 0.45
      );
      spotGrad.addColorStop(0, `rgba(${pr}, ${pg}, ${pb}, 0.11)`);
      spotGrad.addColorStop(0.45, `rgba(${ar}, ${ag}, ${ab}, 0.04)`);
      spotGrad.addColorStop(1, 'rgba(5, 3, 1, 0)');
      ctx.fillStyle = spotGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. 3D Sacred Geometry Orbital Rings (Center Stage Depth)
      const camX = mouseX * 110;
      const camY = mouseY * 80;
      const ringConfigs = [
        { radius: 290, zOffset: 520, tiltX: 0.55 + mouseY * 0.25, tiltY: time * 0.35 + mouseX * 0.3, segments: 64, alpha: 0.16 },
        { radius: 430, zOffset: 640, tiltX: -0.4 + mouseY * 0.18, tiltY: -time * 0.22 + mouseX * 0.2, segments: 80, alpha: 0.1 },
      ];

      ringConfigs.forEach((ring) => {
        ctx.beginPath();
        for (let i = 0; i <= ring.segments; i++) {
          const theta = (i / ring.segments) * Math.PI * 2;
          const rx = Math.cos(theta) * ring.radius;
          const ry = Math.sin(theta) * ring.radius * Math.cos(ring.tiltX);
          const rz = ring.zOffset + Math.sin(theta) * ring.radius * Math.sin(ring.tiltX);

          // Rotate around Y
          const cosY = Math.cos(ring.tiltY);
          const sinY = Math.sin(ring.tiltY);
          const fx = rx * cosY - (rz - ring.zOffset) * sinY;
          const fz = ring.zOffset + rx * sinY + (rz - ring.zOffset) * cosY;

          const { sx, sy } = project3D(fx, ry, fz, camX * 0.4, camY * 0.4);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = `rgba(${pr}, ${pg}, ${pb}, ${ring.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // 3. 3D Spores / Particles with Warp-Speed Streak Lines
      const speedZ = 1.35 + warpBoostRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.z -= speedZ;
        p.x += Math.sin(time + p.phase) * 0.25;
        p.y -= 0.18;

        if (p.z <= 25) {
          p.z = DEPTH;
          p.x = (Math.random() - 0.5) * 1800;
          p.y = (Math.random() - 0.5) * 1200;
        }

        const { sx, sy, scale } = project3D(p.x, p.y, p.z, camX, camY);
        if (sx < -50 || sx > width + 50 || sy < -50 || sy > height + 50) continue;

        const depthAlpha = Math.min(1, (1 - p.z / DEPTH) * 1.15);
        const radius = Math.max(0.6, p.baseSize * scale * 1.35);

        let r = pr;
        let g = pg;
        let b = pb;
        if (p.colorType === 'secondary') {
          r = sr; g = sg; b = sb;
        } else if (p.colorType === 'accent') {
          r = ar; g = ag; b = ab;
        }

        // Draw warp streak if transitioning between Acts
        if (warpBoostRef.current > 1.2) {
          const prevZ = p.z + warpBoostRef.current * 2.6;
          const prevProj = project3D(p.x, p.y, prevZ, camX, camY);
          ctx.beginPath();
          ctx.moveTo(prevProj.sx, prevProj.sy);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${depthAlpha * 0.65})`;
          ctx.lineWidth = Math.max(0.8, radius * 0.7);
          ctx.stroke();
        }

        // Draw glowing spore core
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${depthAlpha * 0.75})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block" />

      {/* Anamorphic Cinema Vignette & Subtle Film Frame */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 52%, rgba(4, 2, 1, 0.78) 100%)',
        }}
      />
    </div>
  );
}

