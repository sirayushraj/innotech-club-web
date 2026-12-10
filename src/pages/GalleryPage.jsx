import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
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
              <h1 className="display-headline mt-2 text-6xl text-ink sm:text-7xl">
                CLUB GALLERY
              </h1>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-mute">
                Scenes from the INNOTECH Recruitment 2026 technical briefing, live AI/ML quiz,
                and peer evaluation panels under CSE Department, GIET University.
              </p>
            </div>
          </div>

          <div role="tablist" aria-label="Filter club photographs" className="flex flex-wrap gap-2">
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
                className={`min-h-[44px] rounded-[10px] border px-4 py-2 font-mono text-xs transition-colors ${
                  filter === f.id
                    ? 'border-white/30 bg-white/12 text-ink'
                    : 'border-white/10 bg-[#101115] text-mute hover:border-white/20 hover:text-ink'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              aria-label={`Open photograph: ${photo.alt}`}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#101115] text-left transition-colors hover:border-white/25"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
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
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0c0d10]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <span className="font-mono text-xs text-mute">
                {lightboxIdx + 1} / {visible.length}
              </span>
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
                className="max-h-[72vh] w-auto rounded-lg object-contain"
              />
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={() => setLightboxIdx((i) => (i - 1 + visible.length) % visible.length)}
                className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/15 bg-black/75 text-ink hover:border-white/40"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next photograph"
                onClick={() => setLightboxIdx((i) => (i + 1) % visible.length)}
                className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/15 bg-black/75 text-ink hover:border-white/40"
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
