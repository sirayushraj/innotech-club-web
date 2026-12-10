import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Plus } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { WINGS } from '../data/wings';

function WingArtwork({ id }) {
  switch (id) {
    case 'ai':
      return (
        <svg viewBox="0 0 240 130" aria-hidden="true" className="h-full w-full opacity-80">
          <g stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.2">
            <line x1="42" y1="35" x2="120" y2="65" className="diagram-pulse" />
            <line x1="42" y1="95" x2="120" y2="65" className="diagram-pulse" />
            <line x1="120" y1="28" x2="198" y2="65" className="diagram-pulse" />
            <line x1="120" y1="102" x2="198" y2="65" className="diagram-pulse" />
            <line x1="120" y1="65" x2="198" y2="65" />
            <line x1="42" y1="35" x2="120" y2="28" />
            <line x1="42" y1="95" x2="120" y2="102" />
          </g>
          {[
            [42, 35], [42, 95], [120, 28], [120, 65], [120, 102], [198, 65],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r={idx === 3 ? 11 : 6} fill="none" stroke="var(--accent)" strokeOpacity={idx === 3 ? 0.9 : 0.45} strokeWidth="1.3" />
              <circle cx={cx} cy={cy} r="2.5" fill="var(--accent)" />
            </g>
          ))}
        </svg>
      );
    case 'web3d':
      return (
        <svg viewBox="0 0 240 130" aria-hidden="true" className="h-full w-full opacity-80">
          <g fill="none" stroke="var(--accent)" strokeWidth="1.15">
            <polygon points="120,18 175,48 175,92 120,116 65,92 65,48" strokeOpacity="0.45" />
            <polygon points="120,32 158,54 158,86 120,104 82,86 82,54" strokeOpacity="0.75" className="diagram-pulse" />
            <line x1="120" y1="18" x2="120" y2="116" strokeOpacity="0.25" />
            <line x1="65" y1="48" x2="175" y2="92" strokeOpacity="0.25" />
            <line x1="175" y1="48" x2="65" y2="92" strokeOpacity="0.25" />
          </g>
          <circle cx="120" cy="67" r="4" fill="var(--accent)" />
        </svg>
      );
    case 'hardware':
      return (
        <svg viewBox="0 0 240 130" aria-hidden="true" className="h-full w-full opacity-80">
          <g fill="none" stroke="currentColor" strokeOpacity="0.26" strokeWidth="1.2">
            <rect x="86" y="38" width="68" height="54" rx="6" stroke="var(--accent)" strokeOpacity="0.75" />
            <rect x="100" y="50" width="40" height="30" rx="3" strokeOpacity="0.45" />
            <path d="M40 50 H86 M40 65 H86 M40 80 H86" className="diagram-pulse" />
            <path d="M154 50 H200 M154 65 H200 M154 80 H200" className="diagram-pulse" />
            <path d="M105 18 V38 M120 18 V38 M135 18 V38" />
            <path d="M105 92 V112 M120 92 V112 M135 92 V112" />
          </g>
          <circle cx="120" cy="65" r="5" fill="var(--accent)" />
        </svg>
      );
    case 'web':
      return (
        <svg viewBox="0 0 240 130" aria-hidden="true" className="h-full w-full opacity-80">
          <g fill="none" stroke="var(--accent)" strokeWidth="1.2">
            <ellipse cx="120" cy="65" rx="74" ry="26" strokeOpacity="0.35" />
            <ellipse cx="120" cy="65" rx="74" ry="26" transform="rotate(35 120 65)" strokeOpacity="0.55" className="diagram-pulse" />
            <ellipse cx="120" cy="65" rx="74" ry="26" transform="rotate(-35 120 65)" strokeOpacity="0.55" />
            <circle cx="120" cy="65" r="7" fill="var(--accent)" fillOpacity="0.25" />
            <circle cx="120" cy="65" r="3" fill="var(--accent)" />
          </g>
        </svg>
      );
    case 'cp':
      return (
        <svg viewBox="0 0 240 130" aria-hidden="true" className="h-full w-full opacity-80">
          <g fill="none" stroke="var(--accent)" strokeWidth="1.2">
            <path d="M120 20 L166 38 V68 C166 92 146 108 120 116 C94 108 74 92 74 68 V38 Z" strokeOpacity="0.65" />
            <path d="M120 34 L152 46 V67 C152 84 138 96 120 102 C102 96 88 84 88 67 V46 Z" strokeOpacity="0.4" className="diagram-pulse" />
            <circle cx="120" cy="66" r="6" strokeOpacity="0.9" />
          </g>
        </svg>
      );
    case 'design':
      return (
        <svg viewBox="0 0 240 130" aria-hidden="true" className="h-full w-full opacity-80">
          <g fill="none" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.1">
            <rect x="46" y="22" width="148" height="86" rx="4" />
            <line x1="138" y1="22" x2="138" y2="108" />
            <line x1="138" y1="74" x2="194" y2="74" />
            <circle cx="92" cy="65" r="34" stroke="var(--accent)" strokeOpacity="0.72" strokeWidth="1.4" className="diagram-pulse" />
            <circle cx="166" cy="48" r="16" stroke="var(--accent)" strokeOpacity="0.45" />
          </g>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 130" aria-hidden="true" className="h-full w-full opacity-80">
          <g fill="none" stroke="var(--accent)" strokeWidth="1.2">
            <path d="M120 20 L166 38 V68 C166 92 146 108 120 116 C94 108 74 92 74 68 V38 Z" strokeOpacity="0.65" />
            <path d="M120 34 L152 46 V67 C152 84 138 96 120 102 C102 96 88 84 88 67 V46 Z" strokeOpacity="0.4" className="diagram-pulse" />
            <circle cx="120" cy="66" r="6" strokeOpacity="0.9" />
          </g>
        </svg>
      );
  }
}

export default function HorizontalCarousel() {
  const railRef = useRef(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const { shortlistedWings, toggleShortlistWing } = useTheme();

  const scrollByCards = (dir) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 364, behavior: 'smooth' });
  };

  const onMouseDown = (e) => {
    if (!railRef.current) return;
    if (e.target?.closest?.('button, a')) return;
    dragState.current = {
      active: true,
      startX: e.pageX - railRef.current.offsetLeft,
      scrollLeft: railRef.current.scrollLeft,
    };
  };

  const onMouseMove = (e) => {
    if (!dragState.current.active || !railRef.current) return;
    e.preventDefault();
    const x = e.pageX - railRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.4;
    railRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDrag = () => {
    dragState.current.active = false;
  };

  return (
    <section id="wings" className="editorial-sheet px-[var(--gut)] py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="display-headline text-5xl text-ink sm:text-7xl">
              CORE DOMAINS <span className="display-outline">INNOTECH CLUB</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-mute">
              Official domains from the CSE Department brief—Web Development, AI / ML, Design, and
              Competitive Programming—plus studio labs. Shortlist tracks to sync with your form.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {shortlistedWings.length > 0 ? (
              <Link
                to="/join"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[rgba(var(--accent-rgb),0.5)] bg-[rgba(var(--accent-rgb),0.14)] px-4 py-2 font-mono text-xs text-ink transition-colors hover:bg-[var(--accent)] hover:text-[var(--on-accent)]"
              >
                <span>
                  Apply with {shortlistedWings.length} track{shortlistedWings.length > 1 ? 's' : ''}
                </span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <div className="rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-mute">
                Shortlist tracks to pre-fill application
              </div>
            )}
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              aria-label="Scroll divisions left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-ink transition-colors hover:border-[var(--accent)]"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              aria-label="Scroll divisions right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-ink transition-colors hover:border-[var(--accent)]"
            >
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          data-cursor="drag"
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
          className="no-scrollbar mt-12 flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto pb-4 active:cursor-grabbing"
        >
          {WINGS.map((w) => {
            const active = shortlistedWings.includes(w.id);
            return (
              <article
                key={w.id}
                className={`luxury-card group flex w-[310px] shrink-0 snap-start flex-col justify-between rounded-2xl p-6 sm:w-[344px] ${
                  active ? 'border-[rgba(var(--accent-rgb),0.55)]' : ''
                }`}
              >
                <div>
                  <div
                    className={`relative flex h-44 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${w.accent} bg-[#0b0c10] p-3`}
                  >
                    <WingArtwork id={w.id} />
                    <span className="absolute right-3 top-3 font-mono text-[10px] tracking-[0.2em] text-white/30">
                      {w.tag}
                    </span>
                    <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
                      {w.squads}
                    </span>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-2">
                    <h3 className="font-serif text-2xl text-ink">{w.title}</h3>
                    <span className="shrink-0 font-mono text-[11px] accent-text">{w.tag}</span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-mute">{w.desc}</p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleShortlistWing(w.id)}
                  aria-pressed={active}
                  className={`mt-6 inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs transition-colors ${
                    active ? 'accent-text' : 'text-ink/85 hover:text-[var(--accent)]'
                  }`}
                >
                  {active ? (
                    <>
                      <Check aria-hidden="true" className="h-3.5 w-3.5" /> Shortlisted for cohort
                    </>
                  ) : (
                    <>
                      Add to track <Plus aria-hidden="true" className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
