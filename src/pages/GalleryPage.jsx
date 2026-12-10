import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CLUB_META, GALLERY_PHOTOS } from '../data/clubData';

const FILTERS = [
  { id: 'all', label: 'All (9)' },
  { id: 'sessions', label: 'Sessions' },
  { id: 'interviews', label: 'Recruitment 2026' },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const visible = GALLERY_PHOTOS.filter((p) => filter === 'all' || p.category === filter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % visible.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + visible.length) % visible.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, visible.length]);

  const activePhoto = lightboxIdx !== null ? visible[lightboxIdx] : null;

  return (
    <div className="relative z-20 min-h-screen px-[var(--gut)] pb-24 pt-36">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex items-start gap-5">
            <img
              src={CLUB_META.logos.dark}
              alt="INNOTECH official club emblem — Pioneering Tomorrow's Tech Today"
              className="hidden h-20 w-20 shrink-0 rounded-xl border border-white/10 bg-black p-1.5 object-contain sm:block"
            />
            <div>
              <p className="font-mono text-xs accent-text">
                Gallery · {CLUB_META.campus} · 07 Oct 2026
              </p>
              <h1 className="display-headline mt-2 text-6xl sm:text-7xl">
                CLUB GALLERY
              </h1>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-mute">
                Scenes from the INNOTECH Recruitment 2026 technical briefing, live AI/ML quiz,
                and peer evaluation panels under CSE Department, GIET University.
              </p>
            </div>
          </div>

          <div role="tablist" aria-label="Filter club photographs" className="liquid-glass flex flex-wrap gap-1.5 rounded-[14px] p-1.5">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => {
                  setFilter(f.id);
                  setLightboxIdx(null);
                }}
                className={`min-h-[40px] rounded-[10px] px-4 py-2 font-mono text-xs transition-all ${
                  filter === f.id
                    ? 'bg-white/15 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                    : 'text-mute hover:bg-white/[0.05] hover:text-ink'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              aria-label={`Inspect photograph: ${photo.title}`}
              className="luxury-card group relative aspect-[4/3] w-full overflow-hidden rounded-2xl text-left"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
              />

              {/* Subtle scrim revealed on hover/focus */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              />

              {/* Top-right floating index + inspect chip */}
              <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-[9px] border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-ink opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span>{String(idx + 1).padStart(2, '0')}</span>
                <ArrowUpRight className="h-3 w-3 accent-text" />
              </div>

              {/* Liquid glass caption drawer sliding up on hover */}
              <div className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-3 rounded-xl border border-white/15 bg-[#0c0d11]/80 px-4 py-3 opacity-0 backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] accent-text">{photo.tag}</span>
                  <span className="font-mono text-[10px] text-faint">{photo.meta}</span>
                </div>
                <p className="mt-1 truncate font-serif text-lg text-ink">{photo.title}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Club photograph lightbox"
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="liquid-glass relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs accent-text">{activePhoto.tag}</span>
                <span className="text-sm font-medium text-ink">{activePhoto.title}</span>
                <span className="hidden font-mono text-xs text-faint sm:inline">
                  · {lightboxIdx + 1} / {visible.length}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close photograph lightbox"
                onClick={() => setLightboxIdx(null)}
                className="flex h-10 w-10 items-center justify-center rounded-[8px] text-mute hover:text-ink"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
            <div className="relative flex items-center justify-center bg-black p-2">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[74vh] w-auto rounded-lg object-contain"
              />
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={() => setLightboxIdx((i) => (i - 1 + visible.length) % visible.length)}
                className="liquid-glass absolute left-4 flex h-11 w-11 items-center justify-center rounded-[10px] text-ink hover:border-white/35"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next photograph"
                onClick={() => setLightboxIdx((i) => (i + 1) % visible.length)}
                className="liquid-glass absolute right-4 flex h-11 w-11 items-center justify-center rounded-[10px] text-ink hover:border-white/35"
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
