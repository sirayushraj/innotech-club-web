import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Box, Layers, Palette, Pause, Play, Search, Sparkles, X } from 'lucide-react';
import { FINISH_PRESETS, useTheme } from '../context/ThemeContext';

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const navigate = useNavigate();
  const {
    finish,
    setFinish,
    explodeOverride,
    setExplodeOverride,
    wireframeMode,
    setWireframeMode,
    stagePaused,
    setStagePaused,
  } = useTheme();

  const actions = useMemo(
    () => [
      { id: 'nav-home', group: 'Navigate', label: 'Inside · 3D Studio Stage', hint: '/', run: () => navigate('/') },
      { id: 'nav-events', group: 'Navigate', label: 'Events · Gatherings & Sprints', hint: '/events', run: () => navigate('/events') },
      { id: 'nav-projects', group: 'Navigate', label: 'Projects · Selected Builds', hint: '/projects', run: () => navigate('/projects') },
      { id: 'nav-gallery', group: 'Navigate', label: 'Gallery · Recruitment 2026 & Sessions', hint: '/gallery', run: () => navigate('/gallery') },
      { id: 'nav-team', group: 'Navigate', label: 'Team · Division Charters', hint: '/team', run: () => navigate('/team') },
      { id: 'nav-join', group: 'Navigate', label: 'Apply · Reserve Cohort Spot', hint: '/join', run: () => navigate('/join') },
      {
        id: 'sec-glow',
        group: 'Jump to Section',
        label: 'Pick the Glow · Finish Switcher',
        hint: '#glow',
        run: () => {
          navigate('/');
          setTimeout(() => document.getElementById('glow')?.scrollIntoView({ behavior: 'smooth' }), 80);
        },
      },
      {
        id: 'sec-xray',
        group: 'Jump to Section',
        label: 'X-Ray Inspect · Optical Lens',
        hint: '#xray',
        run: () => {
          navigate('/');
          setTimeout(() => document.getElementById('xray')?.scrollIntoView({ behavior: 'smooth' }), 80);
        },
      },
      {
        id: 'sec-wings',
        group: 'Jump to Section',
        label: 'Domains · Four Official Tracks',
        hint: '#wings',
        run: () => {
          navigate('/');
          setTimeout(() => document.getElementById('wings')?.scrollIntoView({ behavior: 'smooth' }), 80);
        },
      },
      {
        id: 'sec-gallery',
        group: 'Jump to Section',
        label: 'Gallery · Recruitment 2026 & Sessions',
        hint: '#gallery',
        run: () => {
          navigate('/');
          setTimeout(() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' }), 80);
        },
      },
      ...Object.values(FINISH_PRESETS).map((p) => ({
        id: `theme-${p.id}`,
        group: 'Studio Finish',
        label: `Switch Finish: ${p.name}`,
        hint: finish === p.id ? 'Active' : p.spec,
        swatch: p.swatch,
        run: () => setFinish(p.id),
      })),
      {
        id: 'stage-explode',
        group: '3D Stage',
        label:
          typeof explodeOverride === 'number' && explodeOverride > 0.5
            ? 'Reassemble 3D Emblem'
            : 'Explode 12-Shard 3D Emblem',
        hint: 'WebGL',
        run: () =>
          setExplodeOverride(typeof explodeOverride === 'number' && explodeOverride > 0.5 ? null : 0.95),
      },
      {
        id: 'stage-wireframe',
        group: '3D Stage',
        label: wireframeMode ? 'Disable 3D Wireframe Mesh' : 'Inspect 3D Wireframe Mesh',
        hint: wireframeMode ? 'ON' : 'OFF',
        run: () => setWireframeMode(!wireframeMode),
      },
      {
        id: 'stage-pause',
        group: '3D Stage',
        label: stagePaused ? 'Resume 3D Studio Motion' : 'Pause 3D Studio Motion',
        hint: stagePaused ? 'PAUSED' : 'LIVE',
        run: () => setStagePaused(!stagePaused),
      },
    ],
    [
      explodeOverride,
      finish,
      navigate,
      setExplodeOverride,
      setFinish,
      setStagePaused,
      setWireframeMode,
      stagePaused,
      wireframeMode,
    ]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="INNOTECH studio command palette"
      className="fixed inset-0 z-[95] flex items-start justify-center bg-black/75 px-4 pt-[14vh] backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#101116]/95 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search aria-hidden="true" className="h-4 w-4 accent-text" />
          <label htmlFor="cmd-palette-input" className="sr-only">
            Search commands, routes, and 3D presets
          </label>
          <input
            id="cmd-palette-input"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, section, finish, or 3D mode..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-faint focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="min-h-[32px] rounded-lg border border-white/10 px-2.5 py-1 font-mono text-[10px] text-mute hover:text-ink"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[54vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center font-mono text-xs text-faint">
              No matching command.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => {
                  item.run();
                  onClose();
                }}
                className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                  idx === activeIdx ? 'bg-white/[0.08] text-ink' : 'text-mute hover:text-ink'
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.swatch ? (
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.swatch }} />
                  ) : item.id === 'stage-wireframe' ? (
                    <Box aria-hidden="true" className="h-3.5 w-3.5 accent-text" />
                  ) : item.id === 'stage-pause' ? (
                    stagePaused ? (
                      <Play aria-hidden="true" className="h-3.5 w-3.5 accent-text" />
                    ) : (
                      <Pause aria-hidden="true" className="h-3.5 w-3.5 accent-text" />
                    )
                  ) : item.group === '3D Stage' ? (
                    <Layers aria-hidden="true" className="h-3.5 w-3.5 accent-text" />
                  ) : item.group === 'Studio Finish' ? (
                    <Palette aria-hidden="true" className="h-3.5 w-3.5 accent-text" />
                  ) : (
                    <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-faint" />
                  )}
                  <div>
                    <p className="text-xs font-medium text-ink">{item.label}</p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-faint">{item.group}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-faint">
                  <span>{item.hint}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className={`h-3 w-3 transition-opacity ${
                      idx === activeIdx ? 'opacity-100 accent-text' : 'opacity-0'
                    }`}
                  />
                </div>
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 font-mono text-[10px] text-faint">
          <span>↑↓ Navigate · ↵ Select</span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 hover:text-ink"
          >
            <X aria-hidden="true" className="h-3 w-3" /> INNOTECH Studio Palette
          </button>
        </div>
      </div>
    </div>
  );
}
