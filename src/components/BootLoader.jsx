import React, { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function BootLoader() {
  const { sceneReady } = useTheme();
  const [dismissed, setDismissed] = useState(false);
  const [pct, setPct] = useState(12);

  useEffect(() => {
    const interval = setInterval(() => {
      setPct((prev) => {
        if (sceneReady) return 100;
        if (prev >= 92) return 92;
        return prev + Math.max(1, Math.round((92 - prev) * 0.14));
      });
    }, 60);
    return () => clearInterval(interval);
  }, [sceneReady]);

  useEffect(() => {
    if (!sceneReady) return;
    setPct(100);
    const t = setTimeout(() => setDismissed(true), 780);
    return () => clearTimeout(t);
  }, [sceneReady]);

  if (dismissed) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian transition-all duration-700 ease-out ${
        sceneReady ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <div className="flex flex-col items-center gap-6">
        <div className="relative flex h-16 w-16 items-center justify-center">
          <div className="absolute inset-0 animate-spin rounded-full border border-white/10 border-t-[var(--accent)]" style={{ animationDuration: '1.6s' }} />
          <svg
            viewBox="0 0 36 36"
            className="h-7 w-7 text-ink"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="square"
          >
            <path d="M7 30l11-8 11 8" className="opacity-45" />
            <path d="M7 22l11-8 11 8" className="opacity-75" />
            <path d="M7 14 18 6l11 8" stroke="var(--accent)" />
          </svg>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.34em] text-ink">
            <span>INNOTECH</span>
            <span className="text-faint">/</span>
            <span className="tabular-nums accent-text">{String(pct).padStart(3, '0')}%</span>
          </div>
          <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-200"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
            Initializing 3D Studio Stage
          </p>
        </div>
      </div>
    </div>
  );
}
