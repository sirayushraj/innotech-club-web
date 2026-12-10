import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Command, Menu, X } from 'lucide-react';
import EmberButton from './EmberButton';
import { FINISH_PRESETS, useTheme } from '../context/ThemeContext';

const NAV_ITEMS = [
  { to: '/', label: 'Inside' },
  { to: '/events', label: 'Events' },
  { to: '/projects', label: 'Projects' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/team', label: 'Team' },
];

export default function Navbar({ onOpenPalette }) {
  const [open, setOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const { finish, setFinish, preset } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setScrollPct(Math.min(Math.max(window.scrollY / max, 0), 1));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cycleFinish = () => {
    const keys = Object.keys(FINISH_PRESETS);
    const next = keys[(keys.indexOf(finish) + 1) % keys.length];
    setFinish(next);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-[var(--gut)] py-4">
      <div className="pointer-events-none fixed left-0 right-0 top-0 h-[1px] bg-white/[0.06]">
        <div
          className="h-full bg-gradient-to-r from-white/40 via-[var(--accent)] to-white/70 transition-[width] duration-150"
          style={{ width: `${scrollPct * 100}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link to="/" className="group flex min-h-[44px] items-center gap-3">
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="h-5 w-5 text-ink transition-colors duration-150 group-hover:text-[var(--accent)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="square"
          >
            <path d="M7 30l11-8 11 8" />
            <path d="M7 22l11-8 11 8" />
            <path d="M7 14 18 6l11 8" />
          </svg>
          <span className="font-mono text-xs font-medium tracking-[0.22em] text-ink">
            INNOTECH
          </span>
        </Link>

        {/* Liquid Glass Navigation Capsule */}
        <nav aria-label="Main" className="liquid-glass hidden items-center gap-1 rounded-[14px] px-1.5 py-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative rounded-[10px] px-3.5 py-1.5 text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-white/15 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                    : 'text-mute hover:bg-white/[0.05] hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls + Primary Action */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={cycleFinish}
            aria-label={`Studio lighting finish: ${preset.name}. Activate to cycle finish.`}
            className="liquid-glass flex min-h-[40px] items-center gap-2 rounded-[11px] px-3 text-xs text-mute transition-colors hover:border-white/25 hover:text-ink"
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: preset.swatch }} />
            <span className="hidden lg:inline">{preset.name}</span>
          </button>

          {onOpenPalette && (
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="liquid-glass flex min-h-[40px] items-center gap-1.5 rounded-[11px] px-3 font-mono text-[11px] text-mute transition-colors hover:border-white/25 hover:text-ink"
            >
              <Command aria-hidden="true" className="h-3.5 w-3.5" />
              <span>K</span>
            </button>
          )}

          <EmberButton to="/join" small>
            Apply now
          </EmberButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav-panel"
          className="liquid-glass flex h-11 w-11 items-center justify-center rounded-[11px] text-ink md:hidden"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div id="mobile-nav-panel" className="liquid-glass mt-3 rounded-2xl p-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-[10px] px-4 text-sm ${
                    isActive ? 'bg-white/12 text-ink' : 'text-mute hover:text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={cycleFinish}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-white/15 px-3.5 text-xs text-mute"
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: preset.swatch }} />
              {preset.name}
            </button>
            <EmberButton to="/join" small onClick={() => setOpen(false)}>
              Apply now
            </EmberButton>
          </div>
        </div>
      )}
    </header>
  );
}
