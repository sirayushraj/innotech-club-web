import React, { useEffect, useState } from 'react';
import { Calendar, MapPin, ArrowUpRight, CheckCircle2, Clock, Download, X } from 'lucide-react';
import EmberButton from '../components/EmberButton';
import { CLUB_META } from '../data/clubData';

const EVENTS = [
  {
    id: 'ui-pirates-2026',
    status: 'upcoming',
    category: 'Design Sprint · AVYAKT 5.0',
    title: 'UI PIRATES — Design the Innotech Nexus',
    date: '10 Dec 2026 · 60 Minutes',
    icsStart: '20261210T043000Z',
    icsEnd: '20261210T053000Z',
    venue: 'CSE Department · GIET University, Gunupur',
    seats: 'Individual Sprint · Open to all branches',
    summary:
      '60-minute UI/UX design and AI-augmented prototyping challenge: "Chart the Code. Craft the Interface. Claim the Crown."',
    highlights: [
      '00–10 min briefing & AI prompting · 10–45 min prototype · 45–60 min evaluation',
      'Official scoring: UI 30 · UX 25 · AI Utilization 25 · Completeness 20',
      'Submit via PR with shareable prototype link & AI prompt evidence',
    ],
  },
  {
    id: 'recruitment-2026',
    status: 'past',
    category: 'Recruitment Drive',
    title: 'INNOTECH Recruitment Drive 2026',
    date: '07 Oct 2026 · 16:00–18:00 IST',
    icsStart: '20261007T103000Z',
    icsEnd: '20261007T123000Z',
    venue: 'Administrative Block, GIET University, Rayagada',
    seats: 'Completed · Cohort Onboarding',
    summary:
      'Technical orientation, interactive Kahoot AI/ML quiz, and 1-on-1 student panel interviews across Web Development, AI/ML, Design, and Competitive Programming.',
    highlights: [
      'Faculty mentorship & domain briefing at Administrative Block',
      'Live Kahoot ML quiz & technical problem-solving check',
      'Multi-panel student interviews across all 4 core domains',
    ],
    photo: '/images/gallery/session-quiz.jpeg',
  },
  {
    id: 'web-aiml-clinic',
    status: 'upcoming',
    category: 'Domain Clinic',
    title: 'Web Development & AI/ML Studio Session',
    date: 'Weekly · CSE Lab',
    icsStart: '20261217T113000Z',
    icsEnd: '20261217T130000Z',
    venue: 'CSE Department · GIET University',
    seats: 'Open to INNOTECH members',
    summary:
      'Hands-on building session pairing modern React/Tailwind frontend workflows with practical AI/ML evaluation and deployment.',
    highlights: [
      'Component systems & responsive UI audits',
      'Applied ML model integration & inference clinics',
      'Live peer code review',
    ],
  },
  {
    id: 'cp-ladder-2026',
    status: 'upcoming',
    category: 'Competitive Programming',
    title: 'Algorithmic Sprint & Contest Prep',
    date: 'Bi-weekly · GIET Campus',
    icsStart: '20261219T100000Z',
    icsEnd: '20261219T120000Z',
    venue: 'CSE Department · GIET University',
    seats: 'All branches welcome',
    summary:
      'Timed data structures and algorithm rounds followed by editorial walkthroughs led by the Competitive Programming wing.',
    highlights: [
      '90-minute rated practice round',
      'Complexity optimization & edge-case review',
      'Beginner & advanced problem tracks',
    ],
  },
];

function downloadIcs(evt) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//INNOTECH Club//Events//EN',
    'BEGIN:VEVENT',
    `UID:${evt.id}@innotech.giet`,
    `DTSTART:${evt.icsStart}`,
    `DTEND:${evt.icsEnd}`,
    `SUMMARY:${evt.title}`,
    `LOCATION:${evt.venue}`,
    `DESCRIPTION:${evt.summary}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${evt.id}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function EventsPage() {
  const [filter, setFilter] = useState('all');
  const [rsvps, setRsvps] = useState([]);
  const [activeEvent, setActiveEvent] = useState(null);

  const visible = EVENTS.filter((e) => filter === 'all' || e.status === filter);

  const toggleRsvp = (id) => {
    setRsvps((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  useEffect(() => {
    if (!activeEvent) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveEvent(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeEvent]);

  return (
    <div className="relative z-20 min-h-screen px-[var(--gut)] pb-24 pt-36">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="luxury-card sticky top-28 rounded-2xl p-6">
            <p className="font-mono text-xs accent-text">Filter schedule</p>
            <div className="mt-4 flex flex-col gap-1.5">
              {['all', 'upcoming', 'past'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={filter === tab}
                  onClick={() => setFilter(tab)}
                  className={`flex min-h-[44px] items-center justify-between rounded-[10px] px-4 py-2.5 text-left font-mono text-xs capitalize transition-colors ${
                    filter === tab ? 'bg-white/12 text-ink' : 'text-mute hover:text-ink'
                  }`}
                >
                  <span>{tab}</span>
                  <span className="text-[11px] text-faint">
                    {tab === 'all'
                      ? EVENTS.length
                      : EVENTS.filter((e) => e.status === tab).length}
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-xs text-mute">
                {CLUB_META.fest} · {CLUB_META.department}
              </p>
              <div className="mt-3">
                <EmberButton to="/join" small>
                  Join INNOTECH
                </EmberButton>
              </div>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-9">
          <p className="font-mono text-xs accent-text">02 · Events</p>
          <h1 className="display-headline mt-2 text-6xl text-ink sm:text-7xl">
            AVYAKT 5.0 &amp; SESSIONS
          </h1>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {visible.map((evt, idx) => {
              const reserved = rsvps.includes(evt.id);
              return (
                <article key={evt.id} className="luxury-card group flex h-full flex-col justify-between overflow-hidden rounded-2xl p-7">
                  <div>
                    {evt.photo && (
                      <div className="mb-5 aspect-[16/9] overflow-hidden rounded-xl border border-white/10">
                        <img
                          src={evt.photo}
                          alt={evt.title}
                          className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                        />
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs accent-text">{evt.category}</span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-faint">
                        <Clock aria-hidden="true" className="h-3 w-3" /> {evt.seats}
                      </span>
                    </div>
                    <h2 className="mt-3 font-serif text-3xl text-ink">{evt.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-mute">{evt.summary}</p>
                    <div className="mt-6 space-y-2 border-t border-white/10 pt-5 font-mono text-xs text-mute">
                      <div className="flex items-center gap-2">
                        <Calendar aria-hidden="true" className="h-3.5 w-3.5 accent-text" />
                        <span>{evt.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin aria-hidden="true" className="h-3.5 w-3.5 accent-text" />
                        <span>{evt.venue}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                    {reserved ? (
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 font-mono text-xs accent-text">
                          <CheckCircle2 aria-hidden="true" className="h-4 w-4" /> Pass #INT-{400 + idx}
                        </span>
                        <button
                          type="button"
                          onClick={() => downloadIcs(evt)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[8px] border border-white/15 px-3 font-mono text-[11px] text-ink transition-colors hover:border-white/30"
                        >
                          <Download aria-hidden="true" className="h-3 w-3" /> .ICS
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          evt.status === 'past' ? setActiveEvent(evt) : toggleRsvp(evt.id)
                        }
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-white/15 px-5 py-2 text-xs text-ink transition-colors hover:border-white/30"
                      >
                        {evt.status === 'past' ? 'View recap' : 'Reserve seat'}
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 accent-text" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveEvent(evt)}
                      className="min-h-[44px] px-2 font-mono text-xs text-mute transition-colors hover:text-ink"
                    >
                      Details →
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {activeEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setActiveEvent(null)}
        >
          <div
            className="luxury-card w-full max-w-lg rounded-2xl p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs accent-text">{activeEvent.category}</span>
              <button
                type="button"
                aria-label="Close event details"
                onClick={() => setActiveEvent(null)}
                className="flex h-10 w-10 items-center justify-center rounded-[8px] text-mute hover:text-ink"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
            <h3 id="event-modal-title" className="mt-4 font-serif text-4xl text-ink">
              {activeEvent.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mute">{activeEvent.summary}</p>
            <div className="mt-6 space-y-2 border-t border-white/10 pt-5">
              <p className="font-mono text-xs text-faint">Session highlights</p>
              <ul className="space-y-2 text-xs text-ink/90">
                {activeEvent.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full accent-dot" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5 font-mono text-xs">
              <span className="text-mute">{activeEvent.date}</span>
              {activeEvent.status === 'upcoming' && (
                <button
                  type="button"
                  onClick={() => {
                    toggleRsvp(activeEvent.id);
                    setActiveEvent(null);
                  }}
                  className="min-h-[44px] rounded-[10px] bg-ink px-5 py-2 text-xs font-medium text-[#0a0a0b] transition-colors hover:bg-white"
                >
                  {rsvps.includes(activeEvent.id) ? 'Seat reserved' : 'Confirm RSVP'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
