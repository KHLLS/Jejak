import React, { useState } from 'react';
import { RoleTab, SeniorCard, StudentProfile } from './types';
import { DEFAULT_DEMO_PROFILE, INITIAL_SENIOR_CARDS } from './data/ccitAiCards';
import { SignInGate } from './components/SignInGate';
import { ExplorerView } from './components/ExplorerView';
import { PreparerView } from './components/PreparerView';
import { ContributorView } from './components/ContributorView';
import { SeniorCardDrawer } from './components/SeniorCardDrawer';
import { TrailMark } from './components/Icons';
import { PixelCardIcon, PixelCompassIcon, PixelMapIcon } from './components/PixelArt';

export function App() {
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<RoleTab>('explorer');
  const [cards, setCards] = useState<SeniorCard[]>(INITIAL_SENIOR_CARDS);
  const [profile, setProfile] = useState<StudentProfile>(DEFAULT_DEMO_PROFILE);
  const [inspectedCard, setInspectedCard] = useState<SeniorCard | null>(null);
  const [aiOfflineMode, setAiOfflineMode] = useState(false);

  const handleSignIn = (email: string) => {
    setSignedInEmail(email);
    setProfile((prev) => ({ ...prev, email }));
  };

  const handlePrepareForCard = (card: SeniorCard) => {
    setProfile((prev) => ({
      ...prev,
      targetTrack: card.track,
      targetCompany: card.company,
    }));
    setActiveTab('preparer');
  };

  const handleInspectById = (id: string) => {
    const found = cards.find((c) => c.id === id);
    if (found) setInspectedCard(found);
  };

  const handlePublishCard = (newCard: SeniorCard) => {
    setCards((prev) => [newCard, ...prev]);
  };

  if (!signedInEmail) {
    return <SignInGate onSignIn={handleSignIn} totalCards={cards.length} />;
  }

  const tabs: Array<{ id: RoleTab; label: string; icon: React.ReactNode }> = [
    { id: 'explorer', label: 'Explorer', icon: <PixelCompassIcon className="w-4 h-4" /> },
    { id: 'preparer', label: 'Preparer', icon: <PixelMapIcon className="w-4 h-4" /> },
    { id: 'contributor', label: 'Contributor', icon: <PixelCardIcon className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[var(--page)] text-[var(--ink)] flex flex-col">
      {/* Crisp Pixel-Bordered App Shell */}
      <header className="sticky top-0 z-30 bg-[var(--surface)] border-b-2 border-[var(--px-edge)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand + Department */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('explorer')}
              className="flex items-center gap-2 text-left"
            >
              <span className="w-8 h-8 bg-[var(--canary)] border-2 border-[var(--px-edge)] text-[var(--ink)] flex items-center justify-center">
                <TrailMark className="w-5 h-5" />
              </span>
              <span className="font-pixel text-2xl font-bold leading-none">Jejak</span>
            </button>
            <span className="hidden md:inline font-mono-id text-xs text-[var(--muted)] border-l-2 border-[var(--px-card-edge)] pl-3">
              CCIT FTUI · AI
            </span>
          </div>

          {/* 3-Role Switcher */}
          <nav aria-label="Jejak student roles" className="flex items-center gap-1.5">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setActiveTab(tab.id)}
                  className={
                    active
                      ? 'px-btn-primary px-btn-sm'
                      : 'px-btn-quiet px-btn-sm'
                  }
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Profile Shortcut + Resilience Toggle + Sign Out */}
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setActiveTab('preparer')}
              className="min-h-[36px] px-2.5 py-1 border-2 border-[var(--px-edge)] bg-[var(--cream)] hover:bg-[var(--canary-soft)] text-[var(--ink)] font-semibold transition"
            >
              My Profile ({profile.coursesCompleted.length}c·{profile.skills.length}s·{profile.artifactsBuilt.length}p)
            </button>
            <button
              type="button"
              aria-pressed={aiOfflineMode}
              onClick={() => setAiOfflineMode((v) => !v)}
              title="Simulate AI Gateway outage to verify plain-rule search and gap calculation"
              className={`min-h-[36px] px-2.5 py-1 border-2 font-mono-id text-xs font-semibold transition ${
                aiOfflineMode
                  ? 'bg-[var(--amber-bg)] border-[var(--px-edge)] text-[var(--amber-ink)]'
                  : 'bg-[var(--mint-bg)] border-[var(--px-edge)] text-[var(--mint-ink)]'
              }`}
            >
              {aiOfflineMode ? 'AI: OFFLINE' : 'AI: ONLINE'}
            </button>
            <button
              type="button"
              onClick={() => setSignedInEmail(null)}
              className="min-h-[36px] px-2.5 py-1 border-2 border-[var(--px-card-edge)] bg-[var(--surface)] hover:border-[var(--px-edge)] text-[var(--muted)] hover:text-[var(--ink)] font-semibold transition"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-7">
        {activeTab === 'explorer' && (
          <ExplorerView
            cards={cards}
            aiOfflineMode={aiOfflineMode}
            onInspectCard={setInspectedCard}
            onPrepareForCard={handlePrepareForCard}
          />
        )}

        {activeTab === 'preparer' && (
          <PreparerView
            cards={cards}
            profile={profile}
            aiOfflineMode={aiOfflineMode}
            onUpdateProfile={setProfile}
            onInspectCardById={handleInspectById}
          />
        )}

        {activeTab === 'contributor' && (
          <ContributorView
            nextCardNumber={cards.length + 1}
            aiOfflineMode={aiOfflineMode}
            onPublishCard={handlePublishCard}
            onGoToExplorer={() => setActiveTab('explorer')}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="w-full bg-[var(--surface)] border-t-2 border-[var(--px-edge)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
          <span>
            Signed in as <span className="font-mono-id text-[var(--ink)]">{signedInEmail}</span> ·
            Department-isolated demo data ({cards.length} cards)
          </span>
          <span className="font-mono-id">Jejak · Team Mocin Kenari · GDG OC Semi-Final</span>
        </div>
      </footer>

      {/* Slide-Over Senior Card Drawer */}
      <SeniorCardDrawer
        card={inspectedCard}
        onClose={() => setInspectedCard(null)}
        onPrepareForCard={handlePrepareForCard}
      />
    </div>
  );
}

export default App;
