import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function MoltenFooterWordmark() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const { preset, stagePaused } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');

    const trail = [];
    const embers = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0008,
      vy: -(0.0009 + Math.random() * 0.002),
      r: 0.9 + Math.random() * 1.8,
    }));
    let pointer = { x: -1000, y: -1000, active: false };
    let raf = 0;

    const onMove = (e) => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const x = (e.clientX - rect.left) * dpr;
      const y = (e.clientY - rect.top) * dpr;
      pointer = { x, y, active: true };
      trail.push({ x, y, life: 1 });
      if (trail.length > 30) trail.shift();
    };
    const onLeave = () => {
      pointer.active = false;
    };

    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = (canvas.width = Math.max(wrap.offsetWidth * dpr, 600));
      const h = (canvas.height = Math.max(wrap.offsetHeight * dpr, 240));
      ctx.clearRect(0, 0, w, h);

      const fontSize = Math.min(w * 0.205, h * 0.92);
      ctx.font = `400 ${fontSize}px "Anton", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Opaque sculpted dark slate base (alpha = 1.0 so source-atop effects render at full brightness)
      const baseGrad = ctx.createLinearGradient(0, h * 0.15, 0, h * 0.85);
      baseGrad.addColorStop(0, '#272933');
      baseGrad.addColorStop(0.55, '#191a21');
      baseGrad.addColorStop(1, '#111217');
      ctx.fillStyle = baseGrad;
      ctx.fillText('INNOTECH', w / 2, h / 2 + fontSize * 0.04);

      // Clip all molten light, sweeping reflection & rising embers strictly inside the letterforms
      ctx.save();
      ctx.globalCompositeOperation = 'source-atop';

      const t = stagePaused ? 0.5 : performance.now() * 0.00075;
      const idleX = w * (0.5 + Math.sin(t) * 0.36);
      const idleY = h * 0.48;
      const amb = ctx.createRadialGradient(idleX, idleY, 12, idleX, idleY, w * 0.26);
      amb.addColorStop(0, `${preset.swatch}b8`);
      amb.addColorStop(0.45, `${preset.swatch}48`);
      amb.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = amb;
      ctx.fillRect(0, 0, w, h);

      // Secondary subtle cool rim sweep from opposite edge
      const coolX = w * (0.5 - Math.sin(t) * 0.32);
      const cool = ctx.createRadialGradient(coolX, h * 0.55, 8, coolX, h * 0.55, w * 0.22);
      cool.addColorStop(0, 'rgba(243, 239, 233, 0.28)');
      cool.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cool;
      ctx.fillRect(0, 0, w, h);

      // Crisp rising sparks inside letterforms
      for (const e of embers) {
        if (!stagePaused) {
          e.x += e.vx;
          e.y += e.vy;
          if (e.y < -0.05) {
            e.y = 1.05;
            e.x = Math.random();
          }
        }
        ctx.beginPath();
        ctx.arc(e.x * w, e.y * h, e.r * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `${preset.swatch}e0`;
        ctx.fill();
      }

      // Interactive high-contrast molten cursor light trail
      for (let i = trail.length - 1; i >= 0; i--) {
        const pt = trail[i];
        pt.life -= 0.022;
        if (pt.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        const radius = w * 0.16 * pt.life;
        const g = ctx.createRadialGradient(pt.x, pt.y, 4, pt.x, pt.y, radius);
        g.addColorStop(0, `rgba(255, 250, 238, ${Math.min(1, pt.life * 1.05)})`);
        g.addColorStop(
          0.32,
          `${preset.swatch}${Math.floor(pt.life * 240).toString(16).padStart(2, '0')}`
        );
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // High-contrast crisp machined outline around letterforms
      ctx.strokeStyle = 'rgba(243, 239, 233, 0.3)';
      ctx.lineWidth = 1.5 * dpr;
      ctx.strokeText('INNOTECH', w / 2, h / 2 + fontSize * 0.04);

      // Precision crosshair reticle at active pointer
      if (pointer.active) {
        ctx.strokeStyle = 'rgba(243, 239, 233, 0.9)';
        ctx.lineWidth = 1.5 * dpr;
        ctx.beginPath();
        ctx.moveTo(pointer.x - 10 * dpr, pointer.y);
        ctx.lineTo(pointer.x + 10 * dpr, pointer.y);
        ctx.moveTo(pointer.x, pointer.y - 10 * dpr);
        ctx.lineTo(pointer.x, pointer.y + 10 * dpr);
        ctx.stroke();
      }

      if (!stagePaused || pointer.active) {
        raf = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, [preset.swatch, stagePaused]);

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label="INNOTECH interactive molten wordmark"
      className="relative mt-14 h-44 w-full cursor-none overflow-hidden sm:h-64 md:h-80"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
