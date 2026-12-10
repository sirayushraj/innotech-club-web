import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';

const CATEGORIES = ['All', 'Web Development', 'AI / ML', 'Design', 'Competitive Programming'];

const PROJECTS = [
  {
    id: 'p1',
    category: 'Design',
    title: 'Innotech Nexus · UI Pirates',
    lead: 'AVYAKT 5.0 · Web3D & Design',
    metric: '12-Shard 3D Emblem',
    stack: ['React', 'Three.js', 'GLSL', 'Tailwind'],
    summary:
      'Interactive 3D club stage built around the official INNOTECH emblem, custom GLSL horizon shaders, and scroll-scrubbed telemetry.',
    details:
      'Crafted for the UI Pirates prototyping challenge under CSE Department, GIET University—pairing the 12-mesh logo geometry with real club gallery archives.',
  },
  {
    id: 'p2',
    category: 'AI / ML',
    title: 'Linear Regression & ML Quiz Lab',
    lead: 'AI / ML Domain · 07 Oct 2026',
    metric: 'Interactive Kahoot Session',
    stack: ['Python', 'Scikit-Learn', 'Evaluation'],
    summary:
      'Hands-on onboarding clinic covering supervised learning foundations, regression vs. classification tasks, and model intuition.',
    details:
      'Delivered during the INNOTECH Recruitment 2026 technical briefing at GIET University Administrative Block.',
  },
  {
    id: 'p3',
    category: 'Web Development',
    title: 'Club Recruitment & Gallery Portal',
    lead: 'Web Development Domain',
    metric: 'Responsive + Accessible UI',
    stack: ['React', 'Vite', 'React Router'],
    summary:
      'Multi-view club showcase featuring domain filtering, lightbox media archives, and interactive membership pre-registration.',
    details:
      'Engineered with keyboard-accessible dialogs, semantic ARIA states, and zero-dependency canvas visualizations.',
  },
  {
    id: 'p4',
    category: 'Competitive Programming',
    title: 'DSA & Contest Practice Ladder',
    lead: 'Competitive Programming Domain',
    metric: 'Weekly Timed Drills',
    stack: ['C++', 'Algorithms', 'Graphs'],
    summary:
      'Structured problem sets across dynamic programming, trees, and greedy heuristics for undergraduate coders across branches.',
    details:
      'Includes post-contest editorial walkthroughs and time/space complexity benchmarking sessions in the CSE Department.',
  },
];

export default function ProjectsPage() {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const items = PROJECTS.filter((p) => {
    const matchCat = cat === 'All' || p.category === cat;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q));
    return matchCat && matchQ;
  });

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <div className="relative z-20 min-h-screen px-[var(--gut)] pb-24 pt-36">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="luxury-card sticky top-28 rounded-2xl p-6">
            <p className="font-mono text-xs accent-text">Filter builds</p>
            <div className="relative mt-4">
              <label htmlFor="project-search" className="sr-only">
                Search builds by title or stack
              </label>
              <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-faint" />
              <input
                id="project-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                className="min-h-[44px] w-full rounded-[10px] border border-white/10 bg-black/40 py-2 pl-8 pr-3 text-xs text-ink placeholder:text-faint focus:border-white/30 focus:outline-none"
              />
            </div>
            <div className="mt-4 flex flex-col gap-1.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={cat === c}
                  onClick={() => setCat(c)}
                  className={`min-h-[44px] rounded-[10px] px-4 py-2.5 text-left font-mono text-xs transition-colors ${
                    cat === c ? 'bg-white/12 text-ink' : 'text-mute hover:text-ink'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-9">
          <p className="font-mono text-xs accent-text">03 · Projects</p>
          <h1 className="display-headline mt-2 text-6xl text-ink sm:text-7xl">DOMAIN SHOWCASE</h1>

          {items.length === 0 ? (
            <div className="luxury-card mt-10 rounded-2xl p-8 font-mono text-xs text-mute">
              No builds match "{query}". Clear the search or select another domain.
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {items.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelected(p)}
                  className="luxury-card group flex h-full w-full flex-col justify-between rounded-2xl p-7 text-left"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="accent-text">{p.category}</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-mute transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                    </div>
                    <h2 className="mt-5 font-serif text-3xl text-ink">{p.title}</h2>
                    <p className="mt-1 font-mono text-xs text-faint">
                      {p.lead} · {p.metric}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-mute">{p.summary}</p>
                  </div>
                  <div className="mt-6 flex w-full flex-wrap gap-2 border-t border-white/10 pt-5">
                    {p.stack.map((t) => (
                      <span key={t} className="rounded-[8px] border border-white/10 px-2.5 py-1 font-mono text-[11px] text-mute">
                        {t}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setSelected(null)}
        >
          <div className="luxury-card w-full max-w-lg rounded-2xl p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs accent-text">{selected.category}</span>
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelected(null)}
                className="flex h-10 w-10 items-center justify-center rounded-[8px] text-mute hover:text-ink"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
            <h3 id="project-modal-title" className="mt-4 font-serif text-4xl text-ink">
              {selected.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-faint">
              {selected.lead} · {selected.metric}
            </p>
            <p className="mt-4 text-sm text-mute">{selected.summary}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/85">{selected.details}</p>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
              {selected.stack.map((t) => (
                <span key={t} className="rounded-[8px] border border-white/15 px-3 py-1 font-mono text-[11px] text-ink">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
