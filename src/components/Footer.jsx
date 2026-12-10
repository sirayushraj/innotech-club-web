import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Check } from 'lucide-react';
import MoltenFooterWordmark from './MoltenFooterWordmark';
import { CLUB_META } from '../data/clubData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [saved, setSaved] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSaved(true);
    setEmail('');
  };

  return (
    <footer className="editorial-sheet px-[var(--gut)] pb-10 pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono text-xs text-faint">Club updates</p>
            <h3 className="mt-3 text-xl font-medium text-ink">
              {CLUB_META.tagline}
            </h3>
            <p className="mt-2 text-xs text-mute">
              {CLUB_META.fest} · {CLUB_META.department} · {CLUB_META.campus}
            </p>
            <form onSubmit={onSubmit} className="mt-5 flex max-w-sm gap-2">
              <label htmlFor="dispatch-email" className="sr-only">
                College email address
              </label>
              <input
                id="dispatch-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (saved) setSaved(false);
                }}
                placeholder="student@giet.edu"
                className="min-h-[44px] w-full rounded-[10px] border border-white/15 bg-white/[0.03] px-4 py-2 text-xs text-ink placeholder:text-faint focus:border-white/35 focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[44px] shrink-0 rounded-[10px] bg-ink px-4 py-2 text-xs font-medium text-[#0a0a0b] transition-colors hover:bg-white"
              >
                Notify me
              </button>
            </form>
            {saved && (
              <p role="status" className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs accent-text">
                <Check aria-hidden="true" className="h-3.5 w-3.5" /> Added to the upcoming recruitment alert list
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <p className="font-mono text-xs text-faint">INNOTECH</p>
              <ul className="mt-3 space-y-2.5 text-xs text-mute">
                <li><Link to="/" className="link-draw hover:text-ink">Inside</Link></li>
                <li><Link to="/events" className="link-draw hover:text-ink">Events</Link></li>
                <li><Link to="/projects" className="link-draw hover:text-ink">Projects</Link></li>
                <li><Link to="/gallery" className="link-draw hover:text-ink">Gallery</Link></li>
                <li><Link to="/team" className="link-draw hover:text-ink">Team</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs text-faint">Resources</p>
              <ul className="mt-3 space-y-2.5 text-xs text-mute">
                <li><Link to="/join" className="link-draw hover:text-ink">Join</Link></li>
                <li>
                  <a
                    href={CLUB_META.sourceRepo}
                    target="_blank"
                    rel="noreferrer"
                    className="link-draw hover:text-ink"
                  >
                    UI Pirates Repo <ArrowUpRight aria-hidden="true" className="h-3 w-3 opacity-60" />
                  </a>
                </li>
                <li>
                  <Link to="/events" className="link-draw hover:text-ink">
                    Recruitment 2026 <ArrowUpRight aria-hidden="true" className="h-3 w-3 opacity-60" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs text-faint">Official emblem</p>
            <div className="mt-3 flex items-center gap-4">
              <img
                src={CLUB_META.logos.dark}
                alt="INNOTECH Club dark emblem"
                className="h-16 w-16 rounded-xl border border-white/10 bg-black p-1 object-contain"
              />
              <div className="text-xs text-mute">
                <p className="font-medium text-ink">INNOTECH Club</p>
                <p className="mt-1 font-mono text-[11px] text-faint">{CLUB_META.fest}</p>
              </div>
            </div>
          </div>
        </div>

        <MoltenFooterWordmark />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-xs text-faint">
          <span>© {new Date().getFullYear()} INNOTECH Club · CSE Department, GIET University</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-mute transition-colors hover:text-ink"
          >
            Back to top <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
