import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const ZONES = [
  {
    id: 'chevrons',
    name: 'Gold chevrons',
    x: 50,
    y: 26,
    temp: '88°C · Primary',
    stress: '1.42 kN',
    detail: 'Leadership, product vision & flagship direction',
  },
  {
    id: 'cobalt',
    name: 'Cobalt facets',
    x: 31,
    y: 58,
    temp: '41°C · Precision',
    stress: '0.96 kN',
    detail: 'AI systems, embedded firmware & full-stack engineering',
  },
  {
    id: 'core',
    name: 'Obsidian core',
    x: 64,
    y: 62,
    temp: '63°C · Structural',
    stress: '2.10 kN',
    detail: 'Industrial craft, peer critique & studio mentorship',
  },
];

export default function ThermalLensInspect() {
  const [lens, setLens] = useState({ x: 50, y: 46, active: false });
  const [viewMode, setViewMode] = useState('thermal');
  const { preset, stagePaused } = useTheme();

  const nearest = ZONES.reduce(
    (best, z) => {
      const d = Math.hypot(z.x - lens.x, z.y - lens.y);
      return d < best.d ? { z, d } : best;
    },
    { z: ZONES[0], d: Infinity }
  ).z;

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(Math.max(((e.clientX - rect.left) / rect.width) * 100, 6), 94);
    const y = Math.min(Math.max(((e.clientY - rect.top) / rect.height) * 100, 8), 92);
    setLens({ x, y, active: true });
  };

  return (
    <section id="xray" className="editorial-sheet px-[var(--gut)] py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="display-headline text-5xl text-ink sm:text-7xl">
            X-RAY INSPECT
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-mute">
            Sweep the optical lens across the emblem chassis or select a zone to inspect thermal
            emission, CAD blueprint, and internal stress vectors.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {ZONES.map((z) => (
              <button
                key={z.id}
                type="button"
                aria-pressed={nearest.id === z.id}
                onClick={() => setLens({ x: z.x, y: z.y, active: true })}
                className={`min-h-[40px] rounded-[10px] border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  nearest.id === z.id
                    ? 'border-white/30 bg-white/10 text-ink'
                    : 'border-white/10 text-mute hover:text-ink'
                }`}
              >
                {z.name}
              </button>
            ))}
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-7 font-mono text-xs">
            <div>
              <dt className="text-faint">Active layer</dt>
              <dd className="mt-1.5 text-base text-ink">{nearest.name}</dd>
            </div>
            <div>
              <dt className="text-faint">Telemetry</dt>
              <dd className="mt-1.5 text-base accent-text">{nearest.temp}</dd>
            </div>
            <div>
              <dt className="text-faint">Load vector</dt>
              <dd className="mt-1.5 text-sm text-ink">{nearest.stress}</dd>
            </div>
            <div>
              <dt className="text-faint">Discipline</dt>
              <dd className="mt-1.5 text-xs text-mute">{nearest.detail}</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <div className="luxury-card rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <span className="font-mono text-xs text-mute">
                Optical Lens · <b className="text-ink">{viewMode.toUpperCase()}</b>
              </span>
              <div role="tablist" aria-label="Optical inspection mode" className="flex rounded-full border border-white/15 bg-black/50 p-1">
                {['thermal', 'blueprint', 'xray'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    aria-selected={viewMode === m}
                    onClick={() => setViewMode(m)}
                    className={`min-h-[36px] rounded-full px-3.5 py-1 font-mono text-[10px] uppercase transition-colors ${
                      viewMode === m ? 'bg-white/15 text-ink' : 'text-mute hover:text-ink'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div
              onMouseMove={onMove}
              onMouseLeave={() => setLens((l) => ({ ...l, active: false }))}
              role="img"
              aria-label={`Interactive optical ${viewMode} inspection viewport focused on ${nearest.name}`}
              className="relative h-80 w-full cursor-crosshair overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c10] select-none sm:h-96"
            >
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(243,239,233,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(243,239,233,0.12) 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }}
              />
              <svg viewBox="0 0 240 200" aria-hidden="true" className="absolute inset-0 h-full w-full">
                <polygon points="120,24 176,62 158,74 120,48 82,74 64,62" fill="#f5a600" opacity="0.82" />
                <polygon points="64,80 112,112 112,162 64,130" fill="#1e7bff" opacity="0.8" />
                <polygon points="176,80 128,112 128,162 176,130" fill="#1e2028" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
                <polygon points="120,64 154,86 120,108 86,86" fill="#14151b" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
              </svg>

              {/* REVEALED OPTICAL LAYER */}
              <div
                className="pointer-events-none absolute inset-0 transition-[clip-path] duration-75 ease-out"
                style={{
                  clipPath: `circle(${lens.active ? 92 : 68}px at ${lens.x}% ${lens.y}%)`,
                  background:
                    viewMode === 'thermal'
                      ? 'radial-gradient(circle at 50% 35%, #230e1c 0%, #100b14 65%, #080910 100%)'
                      : viewMode === 'blueprint'
                      ? '#071426'
                      : '#050608',
                }}
              >
                <div
                  className="absolute inset-0 opacity-45"
                  style={{
                    backgroundImage:
                      viewMode === 'blueprint'
                        ? 'linear-gradient(rgba(56,168,255,0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(56,168,255,0.28) 1px, transparent 1px)'
                        : viewMode === 'thermal'
                        ? `linear-gradient(${preset.swatch}28 1px, transparent 1px), linear-gradient(90deg, ${preset.swatch}28 1px, transparent 1px)`
                        : 'linear-gradient(rgba(243,239,233,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(243,239,233,0.18) 1px, transparent 1px)',
                    backgroundSize: '16px 16px',
                  }}
                />

                {viewMode === 'thermal' && (
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `radial-gradient(circle at 50% 26%, #fff3b0 0%, ${preset.swatch}cc 18%, #ff4d1f77 38%, transparent 62%), radial-gradient(circle at 31% 58%, #38a8ffbb 0%, #1d35a866 26%, transparent 50%), radial-gradient(circle at 64% 62%, #ff5a1faa 0%, #7a261455 24%, transparent 48%)`,
                    }}
                  />
                )}

                <svg viewBox="0 0 240 200" aria-hidden="true" className="absolute inset-0 h-full w-full">
                  <g
                    fill="none"
                    stroke={viewMode === 'blueprint' ? '#58c4ff' : viewMode === 'thermal' ? '#fff7d6' : '#f3efe9'}
                    strokeWidth="1.2"
                  >
                    <polygon points="120,24 176,62 158,74 120,48 82,74 64,62" />
                    <polygon points="64,80 112,112 112,162 64,130" />
                    <polygon points="176,80 128,112 128,162 176,130" />
                    <polygon points="120,64 154,86 120,108 86,86" />
                    <line x1="120" y1="24" x2="120" y2="162" strokeDasharray="3 3" opacity="0.65" />
                    <line x1="64" y1="62" x2="176" y2="130" strokeDasharray="2 3" opacity="0.5" />
                    <line x1="176" y1="62" x2="64" y2="130" strokeDasharray="2 3" opacity="0.5" />
                    <circle cx="120" cy="86" r="24" strokeOpacity="0.6" />
                    <circle cx="120" cy="86" r="42" strokeDasharray="4 4" strokeOpacity="0.45" />
                  </g>
                  <g
                    fill={viewMode === 'blueprint' ? '#8fd3ff' : '#f3efe9'}
                    fontSize="6"
                    fontFamily="IBM Plex Mono, monospace"
                    opacity="0.85"
                  >
                    <text x="125" y="21">SHARD_01 // 120.0MM</text>
                    <text x="14" y="122">AXIS_L // 41°C</text>
                    <text x="155" y="158">CORE_TORQUE // 2.1KN</text>
                  </g>
                </svg>

                {!stagePaused && (
                  <div className="scan-sweep absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-white/15 to-transparent" />
                )}
              </div>

              <div
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60 shadow-[0_0_40px_rgba(0,0,0,0.8),inset_0_0_18px_rgba(255,255,255,0.16)] transition-[width,height] duration-150"
                style={{
                  left: `${lens.x}%`,
                  top: `${lens.y}%`,
                  width: lens.active ? 184 : 136,
                  height: lens.active ? 184 : 136,
                }}
              >
                <span className="absolute left-1/2 top-0 h-2 w-[1px] -translate-x-1/2 bg-white/70" />
                <span className="absolute bottom-0 left-1/2 h-2 w-[1px] -translate-x-1/2 bg-white/70" />
                <span className="absolute left-0 top-1/2 h-[1px] w-2 -translate-y-1/2 bg-white/70" />
                <span className="absolute right-0 top-1/2 h-[1px] w-2 -translate-y-1/2 bg-white/70" />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-mute">
              <span>
                LENS · <b className="text-ink">{nearest.name}</b>
              </span>
              <span className="tabular-nums accent-text">
                X:{String(Math.round(lens.x)).padStart(2, '0')} · Y:{String(Math.round(lens.y)).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
