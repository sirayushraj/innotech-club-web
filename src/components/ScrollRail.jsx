import React, { useEffect, useState } from 'react';

const HOME_STOPS = [
  { id: 'hero', label: '01 Hero' },
  { id: 'story', label: '02 Club' },
  { id: 'glow', label: '03 Finish' },
  { id: 'telemetry', label: '04 Telemetry' },
  { id: 'wings', label: '05 Domains' },
  { id: 'gallery', label: '06 Gallery' },
  { id: 'activity', label: '07 Output' },
  { id: 'xray', label: '08 Inspect' },
  { id: 'specs', label: '09 Architecture' },
  { id: 'reserve', label: '10 Join' },
];

export default function ScrollRail() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setProgress(Math.min(Math.max(window.scrollY / max, 0), 1));

      const threshold = window.innerHeight * 0.42;
      let current = HOME_STOPS[0].id;
      for (const stop of HOME_STOPS) {
        const el = document.getElementById(stop.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= threshold) {
            current = stop.id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <aside
      aria-label="Section progress"
      className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
    >
      <div className="relative h-56 w-[1px] bg-white/15">
        <div
          className="absolute left-0 top-0 w-full bg-white/60 transition-all duration-150"
          style={{ height: `${progress * 100}%` }}
        />
        <span
          className="accent-dot absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-150"
          style={{ top: `${progress * 100}%` }}
        />
      </div>
      <div className="flex flex-col gap-2">
        {HOME_STOPS.map((s) => {
          const isActive = activeId === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              title={s.label}
              aria-label={s.label}
              className="group relative flex items-center"
            >
              <span
                className={`block rounded-full transition-colors duration-150 ${
                  isActive
                    ? 'h-2 w-2 bg-[var(--accent)]'
                    : 'h-1.5 w-1.5 bg-white/20 group-hover:bg-white/60'
                }`}
              />
              <span className="pointer-events-none absolute left-4 whitespace-nowrap rounded-[6px] border border-white/10 bg-[#101115] px-2 py-0.5 font-mono text-[10px] text-ink opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                {s.label}
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
}
