import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CLUB_META } from '../data/clubData';

const SEATS = [
  {
    role: 'Core Domain 01',
    wing: 'Domains',
    title: 'Web Development',
    domain: 'Frontend architecture, React/TypeScript interfaces, backend APIs & club web platforms',
    code: '01',
    photo: '/images/gallery/recruitment-panel-1.jpeg',
  },
  {
    role: 'Core Domain 02',
    wing: 'Domains',
    title: 'AI / ML',
    domain: 'Machine learning fundamentals, interactive technical quizzes, and applied model engineering',
    code: '02',
    photo: '/images/gallery/session-quiz.jpeg',
  },
  {
    role: 'Core Domain 03',
    wing: 'Domains',
    title: 'Design',
    domain: 'UI/UX systems, visual craft, Figma prototypes & UI Pirates sprint mentorship',
    code: '03',
    photo: '/images/gallery/recruitment-panel-2.jpeg',
  },
  {
    role: 'Core Domain 04',
    wing: 'Domains',
    title: 'Competitive Programming',
    domain: 'Algorithmic problem solving, data structures & inter-branch contest preparation',
    code: '04',
    photo: '/images/gallery/session-audience-1.jpeg',
  },
  {
    role: 'Department Governance',
    wing: 'Operations',
    title: 'CSE Faculty & Mentors',
    domain: 'Technical orientation, lab access & academic guidance at GIET University, Gunupur',
    code: '05',
    photo: '/images/gallery/session-keynote.jpeg',
  },
  {
    role: 'AVYAKT 5.0',
    wing: 'Operations',
    title: 'Recruitment & Events Panel',
    domain: 'Student interview panels, UI Pirates challenge coordination & peer evaluations',
    code: '06',
    photo: '/images/gallery/recruitment-panel-3.jpeg',
  },
];

const FILTERS = ['All', 'Domains', 'Operations'];

export default function TeamPage() {
  const [filter, setFilter] = useState('All');
  const visible = SEATS.filter((m) => filter === 'All' || m.wing === filter);

  return (
    <div className="relative z-20 min-h-screen px-[var(--gut)] pb-24 pt-36">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex items-start gap-5">
            <img
              src={CLUB_META.logos.dark}
              alt="INNOTECH official emblem"
              className="hidden h-20 w-20 shrink-0 rounded-xl border border-white/10 bg-black p-1.5 object-contain sm:block"
            />
            <div>
              <p className="font-mono text-xs accent-text">
                04 · Team &amp; Structure · {CLUB_META.department}
              </p>
              <h1 className="display-headline mt-2 text-6xl text-ink sm:text-7xl">
                CLUB STRUCTURE
              </h1>
              <p className="mt-3 max-w-xl text-sm text-mute">
                Organized around four core engineering domains under {CLUB_META.fest} at{' '}
                {CLUB_META.campus}.
              </p>
            </div>
          </div>

          <div className="liquid-glass flex flex-wrap gap-1.5 rounded-[14px] p-1.5">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`min-h-[40px] rounded-[10px] px-4 py-1.5 font-mono text-xs transition-all ${
                  filter === f
                    ? 'bg-white/15 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                    : 'text-mute hover:bg-white/[0.05] hover:text-ink'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((m) => (
            <div key={m.title} className="luxury-card group flex flex-col justify-between overflow-hidden rounded-2xl p-6">
              <div>
                <div className="mb-5 aspect-[16/10] overflow-hidden rounded-xl border border-white/10">
                  <img
                    src={m.photo}
                    alt={`${m.title} — INNOTECH Club`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] font-mono text-xs font-medium accent-text">
                    {m.code}
                  </div>
                  <div>
                    <p className="font-mono text-xs accent-text">{m.role}</p>
                    <h2 className="mt-0.5 font-serif text-2xl text-ink">{m.title}</h2>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-mute">{m.domain}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs">
                <span className="text-faint">{CLUB_META.fest}</span>
                <Link to="/join" className="link-draw text-ink hover:text-[var(--accent)]">
                  Apply <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
