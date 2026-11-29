import React, { useState } from 'react';
import { ShieldIcon, TrailMark } from './Icons';
import {
  CampusToCareerScene,
  PixelCampusIcon,
  PixelCardIcon,
  PixelCompassIcon,
  PixelMapIcon,
} from './PixelArt';

interface SignInGateProps {
  onSignIn: (email: string) => void;
  totalCards: number;
}

export const SignInGate: React.FC<SignInGateProps> = ({ onSignIn, totalCards }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!cleaned) {
      setError('Enter your campus email to continue.');
      return;
    }
    if (!cleaned.endsWith('.ac.id') && !cleaned.endsWith('.edu')) {
      setError('Use a verified university email (.ac.id or .edu).');
      return;
    }
    setError('');
    onSignIn(cleaned);
  };

  return (
    <div className="min-h-screen bg-[var(--page)] text-[var(--ink)] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 px-btn-primary px-btn-sm"
      >
        Skip to main content
      </a>

      {/* Minimal Top Bar */}
      <header className="w-full bg-[var(--surface)] border-b-2 border-[var(--px-edge)]">
        <div className="max-w-6xl mx-auto px-5 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 bg-[var(--canary)] border-2 border-[var(--px-edge)] text-[var(--ink)] flex items-center justify-center">
              <TrailMark className="w-5 h-5" />
            </span>
            <span className="font-pixel text-2xl font-bold tracking-tight">Jejak</span>
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono-id text-xs text-[var(--muted)] border-l-2 border-[var(--px-card-edge)] pl-3">
              <PixelCampusIcon className="w-4 h-4" />
              All Campuses
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSignIn('demo.student@ccit.ft.ui.ac.id')}
            className="px-btn-primary px-btn-sm"
          >
            Open Demo
          </button>
        </div>
      </header>

      {/* Clean Hero + Pixel Campus-to-Office Scene */}
      <div className="flex-1 bg-[var(--sky)] flex flex-col justify-between relative overflow-hidden">
        <main id="main-content" className="w-full max-w-6xl mx-auto px-5 pt-8 pb-4 lg:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Left: Short, High-Impact Copy */}
          <section className="lg:col-span-7 space-y-5">
            <div className="px-kicker">Campus Internship Path Map</div>

            <h1 className="font-pixel text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.06] text-[var(--ink)]">
              Internship paths,{' '}
              <span className="px-highlight">mapped from seniors.</span>
            </h1>

            <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-lg">
              See which companies take your major, map your missing skills, and prepare in 10
              minutes a week.
            </p>

            {/* Compact 3-Role Pill Strip */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <div className="px-card-soft px-3 py-2 flex items-center gap-2 text-xs font-bold">
                <PixelCompassIcon className="w-4 h-4 shrink-0" />
                <span>Explore seniors</span>
              </div>
              <div className="px-card-soft px-3 py-2 flex items-center gap-2 text-xs font-bold">
                <PixelMapIcon className="w-4 h-4 shrink-0" />
                <span>Map skill gaps</span>
              </div>
              <div className="px-card-soft px-3 py-2 flex items-center gap-2 text-xs font-bold">
                <PixelCardIcon className="w-4 h-4 shrink-0" />
                <span>5-min peer cards</span>
              </div>
            </div>
          </section>

          {/* Right: Compact Sign-In Card */}
          <section className="lg:col-span-5">
            <div className="px-card p-6 space-y-4">
              <h2 className="font-pixel text-2xl font-bold">Sign in with campus email</h2>

              <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                <div>
                  <label htmlFor="campus-email" className="block text-xs font-bold mb-1.5">
                    University email
                  </label>
                  <input
                    id="campus-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="student@university.ac.id"
                    className="px-input w-full px-3 py-2.5 text-sm"
                  />
                  {error && (
                    <p role="alert" className="text-xs font-semibold text-[var(--coral-ink)] mt-1.5">
                      {error}
                    </p>
                  )}
                </div>

                <button type="submit" className="px-btn-primary w-full">
                  Continue
                </button>
              </form>

              <div className="relative flex items-center">
                <div className="flex-1 border-t-2 border-dashed border-[var(--px-card-edge)]" />
                <span className="px-3 font-px-label text-[10px] text-[var(--muted)]">or</span>
                <div className="flex-1 border-t-2 border-dashed border-[var(--px-card-edge)]" />
              </div>

              <button
                type="button"
                onClick={() => onSignIn('demo.student@ccit.ft.ui.ac.id')}
                className="px-btn-quiet w-full"
              >
                Open Pilot Demo ({totalCards} cards)
              </button>

              <div className="flex items-center gap-2 text-xs text-[var(--muted)] pt-1">
                <ShieldIcon className="w-4 h-4 shrink-0 text-[var(--ink)]" />
                <span>PDP-safe: no names, GPA, allowance, or test leaks.</span>
              </div>
            </div>
          </section>
        </main>

        {/* Panoramic 16-bit Pixel Campus-to-Office Illustration + Emerald Horizon */}
        <div className="w-full mt-4">
          <div className="max-w-6xl mx-auto px-5">
            <CampusToCareerScene className="w-full h-auto block" />
          </div>
          <div className="px-horizon w-full" aria-hidden="true" />
        </div>
      </div>

      {/* Minimal Footer */}
      <footer className="w-full bg-[var(--surface)] border-t-2 border-[var(--px-edge)]">
        <div className="max-w-6xl mx-auto px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
          <span className="font-semibold text-[var(--ink)]">Jejak · Team Mocin Kenari</span>
          <span className="font-mono-id">GDG OC Semi-Final</span>
        </div>
      </footer>
    </div>
  );
};
