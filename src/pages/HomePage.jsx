import React, { useEffect, useState } from 'react';
import { Box, ChevronDown, Pause, Play, RotateCcw } from 'lucide-react';
import EmberButton from '../components/EmberButton';
import ScrollRail from '../components/ScrollRail';
import HorizontalCarousel from '../components/HorizontalCarousel';
import EmberParticleChart from '../components/EmberParticleChart';
import ThermalLensInspect from '../components/ThermalLensInspect';
import WireframeSpecs from '../components/WireframeSpecs';
import { TiltedGridHero } from '@/components/ui/tilted-grid-hero';
import { CLUB_META, GALLERY_PHOTOS } from '../data/clubData';
import { FINISH_PRESETS, useTheme } from '../context/ThemeContext';

const STORY_BEATS = [
  {
    step: '01 · Identity',
    headline: 'Pioneering tomorrow’s tech',
    body: 'INNOTECH is the flagship technical club under the CSE Department at GIET University, Gunupur—driving hands-on engineering and creative sprints under AVYAKT 5.0.',
    meta: ['12 geometric shards · Official emblem', 'CSE Department · GIET University'],
  },
  {
    step: '02 · Domains',
    headline: 'Four core engineering tracks',
    body: 'Members build across Web Development, AI / ML, Design, and Competitive Programming—combining live studio sessions, technical quizzes, and peer critiques.',
    meta: ['Web Dev · AI/ML · Design · CP', 'Open to students across branches'],
  },
  {
    step: '03 · UI Pirates',
    headline: 'Chart the code, craft the UI',
    body: 'Scroll through the exploded 12-shard mark built for the UI Pirates prototyping challenge—pairing real-time Three.js geometry with custom GLSL studio shaders.',
    meta: ['AVYAKT 5.0 flagship sprint', '10 December 2026 · 60-min challenge'],
  },
  {
    step: '04 · Recruitment',
    headline: 'Join the next cohort',
    body: 'From technical quizzes to interactive panel discussions in the Administrative Block, every cycle brings new builders into the club.',
    cta: true,
  },
];

const FAQS = [
  {
    q: 'Who can join INNOTECH Club?',
    a: 'INNOTECH welcomes undergraduate students from all branches at GIET University who want to build across Web Development, AI/ML, Design, and Competitive Programming.',
  },
  {
    q: 'What is UI Pirates under AVYAKT 5.0?',
    a: 'UI Pirates is an individual 60-minute UI/UX and AI-augmented prototyping sprint hosted by INNOTECH Club (CSE Department) on 10 December 2026 to design the Innotech Nexus.',
  },
  {
    q: 'How does INNOTECH recruitment work?',
    a: 'Recruitment combines an interactive technical briefing and live quiz round with one-on-one panel conversations covering your chosen domain and problem-solving mindset.',
  },
  {
    q: 'What domains are showcased in the club?',
    a: 'Our four official showcase domains are Web Development, AI/ML, Design, and Competitive Programming, supported by Web3D and systems prototyping workshops.',
  },
];

function CohortPassCard({ preset }) {
  const [tier, setTier] = useState('builder');

  return (
    <div className="luxury-card mt-10 overflow-hidden rounded-2xl p-6 text-left">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono text-[11px] text-faint">
        <span className="tracking-[0.2em] text-ink">INNOTECH · AVYAKT 5.0</span>
        <div className="flex items-center gap-2">
          {['builder', 'sprint'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTier(t)}
              aria-pressed={tier === t}
              className={`min-h-[32px] rounded-[8px] px-3 py-1 text-[11px] capitalize transition-colors ${
                tier === t
                  ? 'border border-white/20 bg-white/10 text-ink'
                  : 'border border-white/10 text-mute hover:text-ink'
              }`}
            >
              {t} pass
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 py-5">
        <div>
          <p className="text-sm font-medium text-ink">
            {tier === 'builder' ? 'Club Domain Membership' : 'UI Pirates Sprint Entry'} · {preset.name}
          </p>
          <p className="mt-1 text-xs text-mute">
            {tier === 'builder'
              ? 'Web Development, AI/ML, Design & Competitive Programming workshops'
              : '60-minute AI-augmented design & prototype sprint · CSE Department'}
          </p>
        </div>
        <span className="shrink-0 rounded-[8px] border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-xs accent-text">
          Open
        </span>
      </div>

      <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-4 font-mono text-[11px]">
        <div>
          <p className="text-faint">07 Oct 2026</p>
          <p className="mt-1 text-mute">Recruitment</p>
        </div>
        <div>
          <p className="text-faint">10 Dec 2026</p>
          <p className="mt-1 text-mute">UI Pirates</p>
        </div>
        <div>
          <p className="text-faint">GIET Univ.</p>
          <p className="mt-1 text-mute">CSE Dept</p>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const {
    finish,
    setFinish,
    preset,
    explodeOverride,
    setExplodeOverride,
    wireframeMode,
    setWireframeMode,
    stagePaused,
    setStagePaused,
  } = useTheme();
  const [openFaq, setOpenFaq] = useState(0);
  const [scrub, setScrub] = useState(0);
  const [heroFade, setHeroFade] = useState(1);

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight || 900;
      setHeroFade(Math.max(0, 1 - window.scrollY / (vh * 0.95)));

      const el = document.getElementById('telemetry');
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const k = Math.min(
        Math.max((window.innerHeight - rect.top) / (window.innerHeight + rect.height * 0.4), 0),
        1
      );
      setScrub(k);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const orbitDeg = Math.round(scrub * 360);
  const activeShards = Math.max(1, Math.round(1 + scrub * 11));
  const frameRate = stagePaused ? 0 : Math.round(58 + scrub * 2);

  const wavePath = Array.from({ length: 28 }, (_, i) => {
    const x = (i / 27) * 280;
    const amp = 8 + scrub * 14;
    const y = 24 + Math.sin(i * 0.55 + scrub * 8) * amp * Math.sin((i / 27) * Math.PI);
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <div className="relative">
      <ScrollRail />

      {/* 1. HERO SECTION */}
      <section
        id="hero"
        className="relative flex min-h-screen flex-col justify-end px-[var(--gut)] pb-12 pt-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-1/2 z-0 -translate-y-1/2 text-center"
          style={{
            opacity: heroFade,
            transform: `translate3d(0, calc(-50% - ${(1 - heroFade) * 24}px), 0)`,
          }}
        >
          <div className="hero-wordmark">INNOTECH</div>
        </div>

        <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="hero-enter mb-3 font-mono text-xs text-mute">
              {CLUB_META.fest} · {CLUB_META.department} · {CLUB_META.campus}
            </p>
            <h1 className="hero-enter-delay-1 font-serif text-4xl leading-[1.04] text-ink sm:text-6xl">
              {CLUB_META.tagline}
            </h1>
          </div>

          <div className="hero-enter-delay-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setStagePaused((p) => !p)}
              aria-pressed={stagePaused}
              aria-label={stagePaused ? 'Resume 3D ambient motion' : 'Pause 3D ambient motion'}
              className="glass-pill inline-flex min-h-[46px] items-center gap-2 rounded-[10px] px-4 text-xs text-mute transition-colors hover:border-white/20 hover:text-ink"
            >
              {stagePaused ? (
                <>
                  <Play aria-hidden="true" className="h-3.5 w-3.5" /> Resume 3D
                </>
              ) : (
                <>
                  <Pause aria-hidden="true" className="h-3.5 w-3.5" /> Pause 3D
                </>
              )}
            </button>
            <EmberButton to="/join">Join INNOTECH</EmberButton>
          </div>
        </div>
      </section>

      {/* 2. SCROLL-CHOREOGRAPHED EXPLODED ANATOMY */}
      <section id="story" className="relative z-20 px-[var(--gut)]">
        <div className="mx-auto max-w-7xl">
          {STORY_BEATS.map((beat) => (
            <div key={beat.headline} className="flex min-h-[84vh] items-center">
              <div className="max-w-md rounded-2xl border border-white/[0.09] bg-[#0c0d10]/88 p-6 backdrop-blur-md sm:p-7">
                <p className="font-mono text-xs accent-text">{beat.step}</p>
                <h2 className="display-headline mt-2.5 text-4xl text-ink sm:text-6xl">
                  {beat.headline}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-mute">{beat.body}</p>
                {beat.meta && (
                  <div className="mt-5 space-y-1 border-t border-white/10 pt-4 font-mono text-xs text-faint">
                    {beat.meta.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                )}
                {beat.cta && (
                  <div className="mt-6">
                    <EmberButton to="/join" small>
                      Apply for membership
                    </EmberButton>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE MATERIAL & EXPLODE STUDIO */}
      <section id="glow" className="relative z-20 flex min-h-[90vh] items-center px-[var(--gut)]">
        <div className="mx-auto flex w-full max-w-7xl justify-end">
          <div className="max-w-md rounded-2xl border border-white/[0.09] bg-[#0c0d10]/88 p-7 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs accent-text">Live material studio</span>
              <button
                type="button"
                onClick={() => setWireframeMode((w) => !w)}
                aria-pressed={wireframeMode}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-[8px] border px-3 font-mono text-[11px] transition-colors ${
                  wireframeMode
                    ? 'border-white/30 bg-white/12 text-ink'
                    : 'border-white/12 text-mute hover:text-ink'
                }`}
              >
                <Box aria-hidden="true" className="h-3.5 w-3.5" /> Wireframe
              </button>
            </div>

            <h2 className="display-headline mt-3 text-5xl text-ink sm:text-7xl">
              PICK THE FINISH
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-mute">
              Rim lights, shader horizon, and studio accents shift together in real time. Tune
              finish and assembly dispersion below.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {Object.values(FINISH_PRESETS).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setFinish(p.id)}
                  aria-pressed={finish === p.id}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border px-3.5 py-2 text-xs font-medium transition-colors ${
                    finish === p.id
                      ? 'border-white/30 bg-white/12 text-ink'
                      : 'border-white/10 bg-[#0a0a0b] text-mute hover:border-white/20 hover:text-ink'
                  }`}
                >
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.swatch }} />
                  {p.name}
                </button>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="flex items-center justify-between font-mono text-xs text-mute">
                <label htmlFor="explode-slider">Assembly explode</label>
                <div className="flex items-center gap-2">
                  <span className="tabular-nums accent-text">
                    {typeof explodeOverride === 'number'
                      ? `${Math.round(explodeOverride * 100)}% manual`
                      : 'Scroll sync'}
                  </span>
                  {typeof explodeOverride === 'number' && (
                    <button
                      type="button"
                      onClick={() => setExplodeOverride(null)}
                      aria-label="Reset explode slider to scroll synchronization"
                      className="inline-flex min-h-[30px] items-center gap-1 rounded-[8px] border border-white/15 px-2.5 text-[11px] text-ink hover:border-white/30"
                    >
                      <RotateCcw aria-hidden="true" className="h-3 w-3" /> Auto
                    </button>
                  )}
                </div>
              </div>
              <input
                id="explode-slider"
                type="range"
                min="0"
                max="100"
                value={typeof explodeOverride === 'number' ? Math.round(explodeOverride * 100) : 0}
                onChange={(e) => setExplodeOverride(Number(e.target.value) / 100)}
                className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[var(--accent)]"
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 font-mono text-xs">
              <div>
                <span className="text-faint">Rim Kelvin</span>
                <p className="mt-0.5 text-ink">{preset.kelvin}</p>
              </div>
              <div>
                <span className="text-faint">Finish</span>
                <p className="mt-0.5 truncate accent-text">{preset.name}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SCROLL-SCRUBBED LIVE TELEMETRY */}
      <section id="telemetry" className="relative z-20 flex min-h-[82vh] items-end px-[var(--gut)] pb-20">
        <div className="mx-auto grid w-full max-w-7xl items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="display-headline text-5xl text-ink sm:text-6xl">
              LIVE STAGE
              <br />
              TELEMETRY
            </h2>
            <p className="mt-4 max-w-sm text-sm text-mute">
              Scroll playhead scrubbed directly against the 12-mesh WebGL assembly at native
              display refresh rate.
            </p>
            <svg viewBox="0 0 280 48" aria-hidden="true" className="mt-5 h-10 w-64 overflow-visible">
              <line x1="0" y1="24" x2="280" y2="24" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
              <path d={wavePath} fill="none" stroke="var(--accent)" strokeWidth="1.6" />
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-6 md:col-span-7">
            <div className="rounded-2xl border border-white/[0.09] bg-[#0c0d10]/85 p-5 backdrop-blur-md">
              <p className="font-sans text-3xl font-light tabular-nums text-ink sm:text-5xl">
                {activeShards}
                <span className="ml-1 text-base text-mute">/12</span>
              </p>
              <p className="mt-1.5 font-mono text-xs text-faint">3D assemblies</p>
            </div>
            <div className="rounded-2xl border border-white/[0.09] bg-[#0c0d10]/85 p-5 backdrop-blur-md">
              <p className="font-sans text-3xl font-light tabular-nums text-ink sm:text-5xl">
                {orbitDeg}
                <span className="ml-0.5 text-base text-mute">°</span>
              </p>
              <p className="mt-1.5 font-mono text-xs text-faint">Orbit sweep</p>
            </div>
            <div className="rounded-2xl border border-white/[0.09] bg-[#0c0d10]/85 p-5 backdrop-blur-md">
              <p className="font-sans text-3xl font-light tabular-nums text-ink sm:text-5xl">
                {frameRate}
                <span className="ml-1 text-base text-mute">FPS</span>
              </p>
              <p className="mt-1.5 font-mono text-xs text-faint">
                {stagePaused ? 'Stage paused' : 'WebGL canvas'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OFFICIAL CLUB DOMAINS */}
      <HorizontalCarousel />

      {/* 6. 3D CYLINDRICAL CURVED GALLERY STREAM */}
      <section id="gallery" className="editorial-sheet px-[var(--gut)] py-24">
        <div className="mx-auto max-w-7xl">
          <TiltedGridHero
            images={GALLERY_PHOTOS}
            speed={4}
            tileHeight={26}
            aspectRatio={16 / 9}
            gap={6}
            axis={56}
            curve={80}
            fade={12}
            paused={stagePaused}
            className="h-[540px] w-full rounded-2xl border border-white/[0.09] bg-[#0a0a0b] sm:h-[600px]"
          >
            <div className="relative z-10 flex h-full flex-col items-center justify-between py-10 text-center">
              <div className="px-6">
                <p className="font-mono text-xs accent-text">
                  Recruitment 2026 · {CLUB_META.campus}
                </p>
                <h2 className="display-headline mt-2 text-balance text-4xl text-ink sm:text-6xl">
                  CLUB GALLERY
                </h2>
              </div>

              <div className="flex flex-col items-center gap-4 px-6">
                <p className="max-w-md text-balance text-sm text-mute">
                  Briefing sessions, live AI/ML quizzes, and recruitment panels across the CSE
                  Department.
                </p>
                <EmberButton to="/gallery" small>
                  Open full gallery
                </EmberButton>
              </div>
            </div>
          </TiltedGridHero>
        </div>
      </section>

      {/* 7. INTERACTIVE EMBER PARTICLE CHART */}
      <EmberParticleChart />

      {/* 8. INTERACTIVE X-RAY / THERMAL CURSOR LENS */}
      <ThermalLensInspect />

      {/* 9. 3D WIREFRAME BLUEPRINT ARCHITECTURE SPECS */}
      <WireframeSpecs />

      {/* 10. QUESTIONS ACCORDION */}
      <section className="editorial-sheet px-[var(--gut)] py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display-headline text-5xl text-ink sm:text-6xl">QUESTIONS</h2>
            <p className="mt-3 text-sm text-mute">
              Details on INNOTECH Club eligibility, UI Pirates under AVYAKT 5.0, and Recruitment
              2026 at GIET University.
            </p>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-3">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex min-h-[48px] w-full items-center justify-between gap-4 py-2 text-left"
                  >
                    <span className="text-base font-medium text-ink">{item.q}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-mute transition-transform duration-200 ${
                        isOpen ? 'rotate-180 accent-text' : ''
                      }`}
                    />
                  </button>
                  <div className="accordion-content" data-open={isOpen}>
                    <div className="accordion-inner">
                      <p className="pb-3 pt-1 max-w-2xl text-sm leading-relaxed text-mute">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. COHORT CYCLE TICKET */}
      <section id="reserve" className="editorial-sheet px-[var(--gut)] py-28">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="display-headline text-5xl text-ink sm:text-6xl">AVYAKT 5.0</h2>
          <p className="mt-3 text-sm text-mute">
            Apply to join INNOTECH Club under the CSE Department at GIET University or register for
            the UI Pirates prototyping challenge.
          </p>

          <CohortPassCard preset={preset} />

          <div className="mt-8">
            <EmberButton to="/join">Apply for membership</EmberButton>
          </div>
        </div>
      </section>
    </div>
  );
}
