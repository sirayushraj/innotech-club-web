import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const SERIES = {
  semester: [
    { key: 'WEB', label: 'Web Development', value: 92, metric: 'Core domain · React & APIs', subtitle: 'Frontend craft, full-stack & WebGL interfaces' },
    { key: 'AI', label: 'AI / ML', value: 95, metric: 'Core domain · Live quiz & labs', subtitle: 'Regression, inference & AI-augmented builds' },
    { key: 'UX', label: 'Design', value: 86, metric: 'Core domain · UI Pirates', subtitle: 'Brand systems, Figma & interactive UX' },
    { key: 'CP', label: 'Competitive Programming', value: 84, metric: 'Core domain · Contest track', subtitle: 'DSA drills, timed rounds & peer analysis' },
    { key: '3D', label: 'Web3D & Shaders', value: 80, metric: 'Studio lab · Three.js', subtitle: 'GLSL shaders & 12-part emblem pipelines' },
  ],
  'ui pirates': [
    { key: 'UI', label: 'Visual UI Craft', value: 30, metric: '30 / 100 rubric weight', subtitle: 'Official UI Pirates scoring allocation' },
    { key: 'UX', label: 'User Experience', value: 25, metric: '25 / 100 rubric weight', subtitle: 'Official UI Pirates scoring allocation' },
    { key: 'AI', label: 'AI Utilization', value: 25, metric: '25 / 100 rubric weight', subtitle: 'Prompting, iteration & verification' },
    { key: 'FN', label: 'Completeness', value: 20, metric: '20 / 100 rubric weight', subtitle: 'Responsive states & working deliverables' },
    { key: '60M', label: 'Sprint Window', value: 60, metric: '60 minutes total sprint', subtitle: '00–10 briefing · 10–45 build · 45–60 eval' },
  ],
};

export default function EmberParticleChart() {
  const [mode, setMode] = useState('semester');
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const canvasRef = useRef(null);
  const animValsRef = useRef([92, 84, 76, 88, 79]);
  const { preset, stagePaused } = useTheme();

  const data = SERIES[mode];
  const active = data[hoveredIdx] || data[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf = 0;

    const particles = Array.from({ length: 420 }, (_, i) => ({
      col: i % 5,
      rx: Math.random(),
      ry: Math.random(),
      vy: 0.002 + Math.random() * 0.0055,
      size: 1.1 + Math.random() * 1.4,
    }));

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = (canvas.width = Math.max(canvas.offsetWidth * dpr, 300));
      const h = (canvas.height = Math.max(canvas.offsetHeight * dpr, 160));
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(243,239,233,0.06)';
      ctx.lineWidth = 1;
      [0.25, 0.5, 0.75, 1].forEach((ratio) => {
        const y = h - 26 * dpr - ratio * (h * 0.72);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      });

      const colW = w / 5;
      const barW = colW * 0.54;

      data.forEach((item, idx) => {
        animValsRef.current[idx] += (item.value - animValsRef.current[idx]) * (stagePaused ? 1 : 0.12);
        const val = animValsRef.current[idx];
        const bx = idx * colW + (colW - barW) / 2;
        const bh = (val / 100) * (h * 0.74);
        const by = h - bh - 24 * dpr;

        const grad = ctx.createLinearGradient(0, by, 0, h - 24 * dpr);
        grad.addColorStop(0, idx === hoveredIdx ? `${preset.swatch}2e` : 'rgba(255,255,255,0.04)');
        grad.addColorStop(1, 'rgba(255,255,255,0.01)');
        ctx.fillStyle = grad;
        ctx.fillRect(bx, by, barW, bh);

        ctx.fillStyle = idx === hoveredIdx ? preset.swatch : `${preset.swatch}70`;
        ctx.fillRect(bx, by, barW, 2.5 * dpr);
      });

      for (const p of particles) {
        const val = animValsRef.current[p.col];
        const bh = (val / 100) * (h * 0.74);
        const by = h - bh - 24 * dpr;
        const bx = p.col * colW + (colW - barW) / 2;

        if (!stagePaused) {
          p.ry -= p.vy;
          if (p.ry < -0.08) {
            p.ry = 1;
            p.rx = Math.random();
          }
        }

        const x = bx + p.rx * barW;
        const y = by + p.ry * bh;
        const isHot = p.col === hoveredIdx;
        ctx.fillStyle = isHot ? preset.swatch : `${preset.swatch}88`;
        ctx.globalAlpha = p.ry < 0 ? (isHot ? 0.55 : 0.2) : isHot ? 0.95 : 0.45;
        ctx.fillRect(x, y, p.size * dpr, p.size * dpr);
      }
      ctx.globalAlpha = 1;

      if (!stagePaused) {
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, [data, hoveredIdx, preset.swatch, stagePaused]);

  return (
    <section id="activity" className="editorial-sheet px-[var(--gut)] py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="display-headline text-5xl text-ink sm:text-7xl">
            BUILT AT SCALE
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-mute">
            Inspect studio velocity, hackathon sprint turnout, and Demo Day completion rates across
            every core INNOTECH track.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 font-mono text-xs">
            <div>
              <p className="text-faint">Selected output</p>
              <p className="mt-1 text-base text-ink">{active.metric}</p>
            </div>
            <div>
              <p className="text-faint">Cadence</p>
              <p className="mt-1 text-base capitalize accent-text">{mode}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="luxury-card rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-4xl font-semibold tabular-nums text-ink">
                  {active.value}%
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">{active.label}</p>
                  <p className="font-mono text-[11px] text-mute">{active.subtitle}</p>
                </div>
              </div>

              <div role="tablist" aria-label="Activity cadence" className="flex rounded-full border border-white/15 bg-black/50 p-1">
                {['semester', 'ui pirates'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    aria-selected={mode === m}
                    onClick={() => setMode(m)}
                    className={`min-h-[36px] rounded-full px-3.5 py-1 font-mono text-[11px] uppercase transition-colors ${
                      mode === m ? 'bg-white/15 text-ink' : 'text-mute hover:text-ink'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative mt-6 h-60 w-full">
              <canvas
                ref={canvasRef}
                role="img"
                aria-label={`Track velocity chart showing ${active.label} at ${active.value}%`}
                className="h-full w-full"
              />
              <div className="absolute inset-0 grid grid-cols-5">
                {data.map((d, idx) => (
                  <button
                    key={d.key}
                    type="button"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onFocus={() => setHoveredIdx(idx)}
                    onClick={() => setHoveredIdx(idx)}
                    aria-label={`Inspect ${d.label}: ${d.value}%`}
                    aria-pressed={hoveredIdx === idx}
                    className={`flex items-end justify-center pb-1 font-mono text-[11px] transition-colors ${
                      hoveredIdx === idx ? 'accent-text font-semibold' : 'text-mute hover:text-ink'
                    }`}
                  >
                    {d.key}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
