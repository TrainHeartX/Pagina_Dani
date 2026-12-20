/**
 * Immersive Motion Engine — Hero3DFloatingMesh (Enhanced)
 * Upgraded with:
 * - Performance: reduced shadowBlur operations
 * - Enhanced glow FX with color gradients
 * - Smoother mouse tracking interpolation
 * - Visibility API pause
 * - requestAnimationFrame optimization
 */
import React, { useEffect, useRef } from 'react';

export const Hero3DFloatingMesh = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let isVisible = true;

    let width = (canvas.width = 400);
    let height = (canvas.height = 400);

    let targetAngleX = 0;
    let targetAngleY = 0;
    let angleX = 0;
    let angleY = 0;

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect || !rect.width || !rect.height) return;
      const mouseX = e.clientX - (rect.left + rect.width / 2);
      const mouseY = e.clientY - (rect.top + rect.height / 2);
      targetAngleY = (mouseX / rect.width) * Math.PI;
      targetAngleX = (mouseY / rect.height) * Math.PI;
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
      if (isVisible && !animationFrameId) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    // 3D Icosahedron Vertices
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVertices = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];

    const edges = [
      [0, 11], [0, 5], [0, 1], [0, 7], [0, 10], [1, 5], [1, 9], [1, 8], [1, 7],
      [2, 11], [2, 10], [2, 6], [2, 4], [3, 9], [3, 8], [3, 6], [3, 4], [4, 5],
      [4, 9], [5, 11], [6, 7], [6, 10], [7, 8], [8, 9], [10, 11], [4, 11], [2, 5]
    ];

    const scale = 110;
    let time = 0;

    const render = () => {
      if (!isVisible) {
        animationFrameId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      time += 0.015;
      angleX += (targetAngleX - angleX) * 0.05 + 0.005;
      angleY += (targetAngleY - angleY) * 0.05 + 0.008;

      const projected = [];

      // Transform 3D Vertices
      rawVertices.forEach(([vx, vy, vz], idx) => {
        const wave = Math.sin(time * 2 + idx) * 0.15;
        let x = (vx + wave) * scale;
        let y = (vy + wave) * scale;
        let z = (vz + wave) * scale;

        // Rotate Y
        const x1 = x * Math.cos(angleY) + z * Math.sin(angleY);
        const z1 = -x * Math.sin(angleY) + z * Math.cos(angleY);

        // Rotate X
        const y2 = y * Math.cos(angleX) - z1 * Math.sin(angleX);
        const z2 = y * Math.sin(angleX) + z1 * Math.cos(angleX);

        // Perspective Projection
        const fov = 400;
        const pScale = fov / (fov + z2 + 300);
        const px = x1 * pScale + width / 2;
        const py = y2 * pScale + height / 2;

        projected.push({ x: px, y: py, z: z2 });
      });

      // Draw edges — batch shadow settings
      ctx.shadowBlur = 12;
      ctx.shadowColor = 'rgba(212, 163, 66, 0.5)';
      ctx.lineWidth = 2;

      edges.forEach(([i, j]) => {
        const p1 = projected[i];
        const p2 = projected[j];
        const depthAlpha = Math.max(0.15, 0.75 - (p1.z + p2.z) / 500);

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(212, 163, 66, ${depthAlpha})`;
        ctx.stroke();
      });

      // Draw vertex nodes — batch shadow settings
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#D32F2F';

      projected.forEach((p) => {
        const nodeSize = 3.5 + (1 - (p.z + 200) / 400) * 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(2, nodeSize), 0, Math.PI * 2);
        ctx.fillStyle = '#D32F2F';
        ctx.fill();
      });

      // Reset shadow for next frame
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] pointer-events-auto cursor-grab active:cursor-grabbing"
        aria-hidden="true"
      />
    </div>
  );
};

export default Hero3DFloatingMesh;
