import React, { useEffect, useRef, useState } from 'react';
import EmberButton from './EmberButton';
import { useTheme } from '../context/ThemeContext';

const SPECS = [
  { id: '01', name: 'Web Development', detail: 'React, Tailwind, interactive interfaces & APIs', load: 92, tag: 'WEB' },
  { id: '02', name: 'AI / ML Domain', detail: 'Supervised learning, live quizzes & model workflows', load: 95, tag: 'AI' },
  { id: '03', name: 'Design & UI Pirates', detail: 'UI/UX systems, prototyping & AVYAKT 5.0 sprint', load: 88, tag: 'UX' },
  { id: '04', name: 'Competitive Programming', detail: 'Data structures, algorithms & contest sprints', load: 84, tag: 'CP' },
  { id: '05', name: 'Recruitment 2026', detail: 'Technical briefing, quiz & panel interviews', load: 100, tag: 'GIET' },
  { id: '06', name: 'Web3D & Shaders', detail: 'Three.js, GLB geometry & custom GLSL stages', load: 86, tag: '3D' },
  { id: '07', name: 'CSE Dept Mentorship', detail: 'Faculty guidance & cross-branch collaboration', load: 82, tag: 'CSE' },
];

export default function WireframeSpecs() {
  const [activeIdx, setActiveIdx] = useState(0);
  const canvasRef = useRef(null);
  const { preset, stagePaused } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf = 0;
    let angle = 0.6;

    const cubeVerts = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
    ];
    const cubeEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

    const octVerts = [
      [0, 1.3, 0], [0, -1.3, 0], [1.3, 0, 0], [-1.3, 0, 0], [0, 0, 1.3], [0, 0, -1.3],
    ];
    const octEdges = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2],
    ];

    const project = ([x, y, z], a, b, scale, cx, cy) => {
      const ca = Math.cos(a), sa = Math.sin(a);
      const cb = Math.cos(b), sb = Math.sin(b);
      const x1 = x * ca - z * sa;
      const z1 = x * sa + z * ca;
      const y2 = y * cb - z1 * sb;
      const z2 = y * sb + z1 * cb;
      const persp = 4 / (4.8 - z2);
      return [cx + x1 * scale * persp, cy + y2 * scale * persp];
    };

    const draw = () => {
      if (!stagePaused) {
        angle += 0.0085;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = (canvas.width = Math.max(canvas.offsetWidth * dpr, 240));
      const h = (canvas.height = Math.max(canvas.offsetHeight * dpr, 200));
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const tilt = 0.42 + activeIdx * 0.07;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle * 0.45);
      ctx.strokeStyle = 'rgba(243,239,233,0.12)';
      ctx.lineWidth = 1.2 * dpr;
      ctx.setLineDash([4 * dpr, 5 * dpr]);
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.min(w, h) * 0.4, Math.min(w, h) * 0.19, 0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = 'rgba(243,239,233,0.22)';
      ctx.lineWidth = 1.4 * dpr;
      ctx.beginPath();
      cubeEdges.forEach(([i, j]) => {
        const p1 = project(cubeVerts[i], angle, tilt, Math.min(w, h) * 0.24, cx, cy);
        const p2 = project(cubeVerts[j], angle, tilt, Math.min(w, h) * 0.24, cx, cy);
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
      });
      ctx.stroke();

      const innerScale = Math.min(w, h) * (0.09 + (SPECS[activeIdx].load / 100) * 0.11);
      ctx.strokeStyle = preset.swatch;
      ctx.lineWidth = 2 * dpr;
      ctx.beginPath();
      const projectedOct = octVerts.map((v) => project(v, -angle * 1.4, tilt + 0.25, innerScale, cx, cy));
      octEdges.forEach(([i, j]) => {
        ctx.moveTo(projectedOct[i][0], projectedOct[i][1]);
        ctx.lineTo(projectedOct[j][0], projectedOct[j][1]);
      });
      ctx.stroke();

      projectedOct.forEach(([vx, vy]) => {
        ctx.beginPath();
        ctx.arc(vx, vy, 2.8 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = '#f3efe9';
        ctx.fill();
      });

      if (!stagePaused) {
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, [activeIdx, preset.swatch, stagePaused]);

  return (
    <section id="specs" className="editorial-sheet px-[var(--gut)] py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="display-headline text-5xl text-ink sm:text-7xl">
            ARCHITECTURE
          </h2>
          <p className="max-w-md text-sm text-mute">
            One engineering standard across every division. Hover or select any row to inspect how
            the studio operates.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="luxury-card flex h-full flex-col justify-between rounded-3xl p-7 lg:col-span-5">
            <div className="flex items-start justify-between font-mono text-xs">
              <div>
                <p className="text-faint">Active spec</p>
                <p className="mt-1 text-2xl font-medium tabular-nums text-ink">{SPECS[activeIdx].id}</p>
              </div>
              <div className="text-right">
                <p className="text-faint">Intensity</p>
                <p className="mt-1 text-2xl font-medium tabular-nums accent-text">
                  {SPECS[activeIdx].load}%
                </p>
              </div>
            </div>

            <div className="my-4 h-64 w-full">
              <canvas
                ref={canvasRef}
                role="img"
                aria-label={`Rotating 3D wireframe assembly for ${SPECS[activeIdx].name}`}
                className="h-full w-full"
              />
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] text-mute">
              <span>{SPECS[activeIdx].name.toUpperCase()}</span>
              <span className="accent-text">{SPECS[activeIdx].tag} · SYS</span>
            </div>
          </div>

          <div className="luxury-card flex h-full flex-col justify-between rounded-3xl p-7 lg:col-span-7">
            <div className="divide-y divide-white/10">
              {SPECS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={activeIdx === idx}
                  className={`group flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left transition-all ${
                    activeIdx === idx ? 'translate-x-1 text-ink' : 'text-mute hover:text-ink'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs transition-colors ${
                        activeIdx === idx ? 'accent-text font-semibold' : 'text-faint'
                      }`}
                    >
                      {s.id}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-ink">{s.name}</p>
                      <p className="text-xs text-mute">{s.detail}</p>
                    </div>
                  </div>
                  <div className="hidden items-center gap-3 sm:flex">
                    <div className="h-1 w-20 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                        style={{ width: `${s.load}%` }}
                      />
                    </div>
                    <span className="w-10 text-right font-mono text-[11px] text-faint">{s.tag}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-faint">
                Open to all builders &amp; designers
              </span>
              <EmberButton to="/join" small>
                Apply now
              </EmberButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
