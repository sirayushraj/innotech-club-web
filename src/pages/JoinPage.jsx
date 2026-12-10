import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import EmberButton from '../components/EmberButton';
import { useTheme } from '../context/ThemeContext';
import { WINGS } from '../data/wings';
import { CLUB_META } from '../data/clubData';

const TRACKS = ['Web Development', 'AI / ML', 'Design', 'Competitive Programming'];
const LEVELS = ['1st / 2nd Year', '3rd Year', 'UI Pirates Sprint'];

export default function JoinPage() {
  const { preset, shortlistedWings } = useTheme();
  const [track, setTrack] = useState(TRACKS[0]);
  const [level, setLevel] = useState(LEVELS[0]);
  const [form, setForm] = useState({ name: '', email: '', portfolio: '', note: '' });
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!shortlistedWings.length) return;
    const first = WINGS.find((w) => w.id === shortlistedWings[0]);
    if (first?.id === 'web' || first?.id === 'web3d' || first?.id === 'hardware') setTrack('Web Development');
    if (first?.id === 'ai') setTrack('AI / ML');
    if (first?.id === 'design') setTrack('Design');
    if (first?.id === 'cp') setTrack('Competitive Programming');
  }, [shortlistedWings]);

  return (
    <div className="relative z-20 min-h-screen px-[var(--gut)] pb-24 pt-36">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs accent-text">
            05 · Join · {CLUB_META.department}
          </p>
          <h1 className="display-headline mt-2 text-6xl text-ink">JOIN INNOTECH</h1>
          <p className="mt-4 font-serif text-2xl text-ink/90">
            {CLUB_META.tagline} — {CLUB_META.campus}
          </p>

          <div className="luxury-card mt-8 rounded-2xl p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs text-faint">
              <span className="text-ink">Live pass preview</span>
              <span>{preset.name}</span>
            </div>
            <div className="py-5">
              <p className="font-mono text-xs text-faint">Applicant</p>
              <p className="mt-1 font-serif text-3xl text-ink">
                {form.name.trim() || 'Student Builder'}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
                <span className="rounded-[8px] border border-white/15 bg-white/[0.04] px-3 py-1 accent-text">
                  {track}
                </span>
                <span className="rounded-[8px] border border-white/10 px-3 py-1 text-mute">
                  {level}
                </span>
              </div>
            </div>
            {shortlistedWings.length > 0 && (
              <p className="border-t border-white/10 pt-3 font-mono text-xs text-mute">
                Shortlisted tracks: {shortlistedWings.join(', ')}
              </p>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="luxury-card rounded-2xl p-8">
            {done ? (
              <div role="status" className="py-12 text-center">
                <CheckCircle2 aria-hidden="true" className="mx-auto h-12 w-12 accent-text" />
                <h2 className="mt-4 font-serif text-4xl text-ink">Interest recorded</h2>
                <p className="mt-2 text-sm text-mute">
                  Sample preview saved for <b className="text-ink">{form.name || 'applicant'}</b> · {track} ({level}).
                </p>
                <button
                  type="button"
                  onClick={() => setDone(false)}
                  className="mt-6 min-h-[44px] rounded-[10px] border border-white/15 px-5 py-2 font-mono text-xs text-ink transition-colors hover:border-white/30"
                >
                  Submit another
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setDone(true);
                }}
                className="space-y-5"
              >
                <div>
                  <p className="mb-2 font-mono text-xs text-faint">Preferred domain</p>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {TRACKS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={track === t}
                        onClick={() => setTrack(t)}
                        className={`min-h-[44px] rounded-[10px] border px-4 py-3 text-left text-xs transition-colors ${
                          track === t
                            ? 'border-white/30 bg-white/10 text-ink'
                            : 'border-white/10 bg-black/40 text-mute hover:text-ink'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 font-mono text-xs text-faint">Track / Year</p>
                  <div className="grid grid-cols-3 gap-2.5">
                    {LEVELS.map((lv) => (
                      <button
                        key={lv}
                        type="button"
                        aria-pressed={level === lv}
                        onClick={() => setLevel(lv)}
                        className={`min-h-[44px] rounded-[10px] border px-3 py-2.5 text-center font-mono text-xs transition-colors ${
                          level === lv
                            ? 'border-white/30 bg-white/10 text-ink'
                            : 'border-white/10 bg-black/40 text-mute hover:text-ink'
                        }`}
                      >
                        {lv}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="join-name" className="mb-1.5 block font-mono text-xs text-mute">
                      Full name
                    </label>
                    <input
                      id="join-name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="min-h-[44px] w-full rounded-[10px] border border-white/15 bg-black/45 px-4 py-3 text-sm text-ink placeholder:text-faint focus:border-white/35 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="join-email" className="mb-1.5 block font-mono text-xs text-mute">
                      College email
                    </label>
                    <input
                      id="join-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="student@giet.edu"
                      className="min-h-[44px] w-full rounded-[10px] border border-white/15 bg-black/45 px-4 py-3 text-sm text-ink placeholder:text-faint focus:border-white/35 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="join-portfolio" className="mb-1.5 block font-mono text-xs text-mute">
                    GitHub or portfolio link
                  </label>
                  <input
                    id="join-portfolio"
                    type="url"
                    value={form.portfolio}
                    onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
                    placeholder="https://github.com/username"
                    className="min-h-[44px] w-full rounded-[10px] border border-white/15 bg-black/45 px-4 py-3 text-sm text-ink placeholder:text-faint focus:border-white/35 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="join-note" className="mb-1.5 block font-mono text-xs text-mute">
                    What do you want to build with INNOTECH
                  </label>
                  <textarea
                    id="join-note"
                    rows={4}
                    required
                    value={form.note}
                    onChange={(e) => setForm({ ...form, note: e.target.value })}
                    placeholder="Share your interest across Web Development, AI/ML, Design, or Competitive Programming"
                    className="w-full rounded-[10px] border border-white/15 bg-black/45 px-4 py-3 text-sm text-ink placeholder:text-faint focus:border-white/35 focus:outline-none"
                  />
                </div>

                <EmberButton type="submit">Submit interest</EmberButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
