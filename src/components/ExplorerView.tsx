import React, { useMemo, useState } from 'react';
import { Outcome, SeniorCard, TrackCategory } from '../types';
import { ALL_TRACKS, CCIT_AI_COURSES } from '../data/ccitAiCards';
import { SearchIcon } from './Icons';

interface ExplorerViewProps {
  cards: SeniorCard[];
  aiOfflineMode: boolean;
  shortlistedIds: string[];
  onToggleShortlist: (id: string) => void;
  onInspectCard: (card: SeniorCard) => void;
  onPrepareForCard: (card: SeniorCard) => void;
}

export const ExplorerView: React.FC<ExplorerViewProps> = ({
  cards,
  aiOfflineMode,
  shortlistedIds,
  onToggleShortlist,
  onInspectCard,
  onPrepareForCard,
}) => {
  const [query, setQuery] = useState('');
  const [selectedTrack, setSelectedTrack] = useState<TrackCategory | 'All'>('All');
  const [selectedOutcome, setSelectedOutcome] = useState<Outcome | 'All'>('All');
  const [selectedCourse, setSelectedCourse] = useState<string>('All');
  const [onlyShortlisted, setOnlyShortlisted] = useState(false);

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((card) => {
      if (onlyShortlisted && !shortlistedIds.includes(card.id)) return false;
      if (selectedTrack !== 'All' && card.track !== selectedTrack) return false;
      if (selectedOutcome !== 'All' && card.outcome !== selectedOutcome) return false;
      if (selectedCourse !== 'All' && !card.coursesUsed.includes(selectedCourse)) return false;
      if (!q) return true;
      return (
        card.company.toLowerCase().includes(q) ||
        card.position.toLowerCase().includes(q) ||
        card.sector.toLowerCase().includes(q) ||
        card.coursesUsed.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [cards, query, selectedTrack, selectedOutcome, selectedCourse, onlyShortlisted, shortlistedIds]);

  const acceptedCount = filteredCards.filter((c) => c.outcome === 'Accepted').length;
  const unsuccessfulCount = filteredCards.length - acceptedCount;

  const resetFilters = () => {
    setQuery('');
    setSelectedTrack('All');
    setSelectedOutcome('All');
    setSelectedCourse('All');
    setOnlyShortlisted(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b-2 border-[var(--px-card-edge)]">
        <div className="space-y-1.5">
          <div className="px-kicker">01 · Explorer Directory</div>
          <h1 className="font-pixel text-3xl sm:text-4xl font-bold leading-tight">
            Where CCIT FTUI AI seniors{' '}
            <span className="px-highlight">actually interned</span>
          </h1>
          <p className="text-sm text-[var(--muted)] max-w-2xl">
            Verified peer trajectories including unsuccessful attempts to prevent survivorship bias.
            Click any record to inspect selection stages and coursework used.
          </p>
        </div>

        <div className="px-card-cream px-3.5 py-2.5 text-xs tabular-nums shrink-0">
          <span className="text-[var(--muted)]">Showing </span>
          <span className="font-mono-id font-bold text-[var(--ink)]">{filteredCards.length}</span>
          <span className="text-[var(--muted)]"> records (</span>
          <span className="font-mono-id font-bold text-[var(--mint-ink)]">{acceptedCount} accepted</span>
          <span className="text-[var(--muted)]">, </span>
          <span className="font-mono-id font-bold text-[var(--coral-ink)]">{unsuccessfulCount} unsuccessful</span>
          <span className="text-[var(--muted)]">)</span>
        </div>
      </div>

      {/* Deterministic Filter Bar */}
      <div className="px-card p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-5 relative">
            <label htmlFor="explorer-search" className="sr-only">
              Search company, position, or course
            </label>
            <SearchIcon className="w-4 h-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="explorer-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search company, position, or course (e.g. GoTo, NLP)..."
              className="px-input w-full min-h-[42px] pl-9 pr-3 py-2 text-sm"
            />
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="filter-track" className="sr-only">
              Filter by track
            </label>
            <select
              id="filter-track"
              value={selectedTrack}
              onChange={(e) => setSelectedTrack(e.target.value as TrackCategory | 'All')}
              className="px-input w-full min-h-[42px] px-3 py-2 text-sm"
            >
              <option value="All">All AI tracks</option>
              {ALL_TRACKS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="filter-course" className="sr-only">
              Filter by course used
            </label>
            <select
              id="filter-course"
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="px-input w-full min-h-[42px] px-3 py-2 text-sm"
            >
              <option value="All">Any course</option>
              {CCIT_AI_COURSES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="filter-outcome" className="sr-only">
              Filter by outcome
            </label>
            <select
              id="filter-outcome"
              value={selectedOutcome}
              onChange={(e) => setSelectedOutcome(e.target.value as Outcome | 'All')}
              className="px-input w-full min-h-[42px] px-3 py-2 text-sm"
            >
              <option value="All">All outcomes</option>
              <option value="Accepted">Accepted only</option>
              <option value="Unsuccessful">Unsuccessful only</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)] pt-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              aria-pressed={onlyShortlisted}
              onClick={() => setOnlyShortlisted((v) => !v)}
              className={`min-h-[36px] px-3 py-1 border-2 font-semibold transition ${
                onlyShortlisted
                  ? 'bg-[var(--canary)] border-[var(--px-edge)] text-[var(--ink)]'
                  : 'bg-[var(--page)] border-[var(--px-card-edge)] text-[var(--ink)] hover:border-[var(--px-edge)]'
              }`}
            >
              My Shortlist ({shortlistedIds.length})
            </button>
            <span className="font-mono-id">
              {aiOfflineMode
                ? 'AI paused · Direct filters still active'
                : 'Works with direct filters · Demo dataset'}
            </span>
          </div>
          {(query || selectedTrack !== 'All' || selectedOutcome !== 'All' || selectedCourse !== 'All' || onlyShortlisted) && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-bold text-[var(--canary-ink)] underline"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Directory List */}
      {filteredCards.length === 0 ? (
        <div className="px-card p-10 text-center space-y-3">
          <h2 className="font-pixel text-2xl font-bold">No senior records match these filters</h2>
          <p className="text-sm text-[var(--muted)] max-w-md mx-auto">
            Try clearing the course or outcome filter to view all {cards.length} anonymized CCIT
            FTUI Artificial Intelligence trajectories.
          </p>
          <button type="button" onClick={resetFilters} className="px-btn-primary">
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredCards.map((card) => {
            const isAccepted = card.outcome === 'Accepted';
            return (
              <article
                key={card.id}
                className="px-card-soft hover:border-[var(--px-edge)] transition-colors p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                {/* Left: Company, Position, Courses */}
                <div className="space-y-2 min-w-0 lg:w-5/12">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-id text-xs font-bold text-[var(--muted)]">
                      {card.id}
                    </span>
                    <span
                      className={`px-2 py-0.5 font-mono-id text-[11px] font-semibold border ${
                        isAccepted
                          ? 'bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)]'
                          : 'bg-[var(--coral-bg)] border-[var(--coral-border)] text-[var(--coral-ink)]'
                      }`}
                    >
                      {isAccepted ? 'ACCEPTED' : `STOPPED: ${card.stoppedAtStage?.toUpperCase()}`}
                    </span>
                    <span className="font-mono-id text-[11px] px-1.5 py-0.5 bg-[var(--cream)] border border-[var(--px-card-edge)] text-[var(--ink)]">
                      {card.creditConversion}
                    </span>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => onInspectCard(card)}
                      className="text-left group"
                    >
                      <h2 className="font-pixel text-xl font-bold text-[var(--ink)] group-hover:underline">
                        {card.company} · {card.position}
                      </h2>
                    </button>
                    <p className="text-xs text-[var(--muted)] mt-0.5">
                      {card.track} · {card.period}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {card.coursesUsed.slice(0, 4).map((course) => (
                      <span
                        key={course}
                        className="px-2 py-0.5 text-xs bg-[var(--page)] border border-[var(--px-card-edge)] text-[var(--muted)]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Middle: Stepped Selection Pipeline */}
                <div className="lg:w-4/12 space-y-1.5">
                  <div className="font-px-label text-[10px] text-[var(--muted)]">
                    Selection stages ({card.stages.length})
                  </div>
                  <div className="flex flex-wrap items-center gap-1">
                    {card.stages.map((stage, idx) => {
                      const failedHere = !isAccepted && card.stoppedAtStage === stage;
                      return (
                        <React.Fragment key={stage}>
                          <span
                            className={`px-2 py-0.5 text-xs border ${
                              failedHere
                                ? 'bg-[var(--coral-bg)] border-[var(--coral-ink)] text-[var(--coral-ink)] font-bold'
                                : 'bg-[var(--surface)] border-[var(--px-card-edge)] text-[var(--ink)] font-medium'
                            }`}
                          >
                            {stage}
                          </span>
                          {idx < card.stages.length - 1 && (
                            <span className="font-mono-id text-xs text-[var(--muted)]" aria-hidden="true">
                              ›
                            </span>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Tactile Pixel Buttons */}
                <div className="lg:w-3/12 flex flex-wrap sm:flex-nowrap lg:justify-end gap-2 shrink-0">
                  <button
                    type="button"
                    aria-pressed={shortlistedIds.includes(card.id)}
                    onClick={() => onToggleShortlist(card.id)}
                    className={`px-btn-sm border-2 font-semibold transition ${
                      shortlistedIds.includes(card.id)
                        ? 'bg-[var(--canary-soft)] border-[var(--px-edge)] text-[var(--ink)]'
                        : 'bg-[var(--surface)] border-[var(--px-card-edge)] text-[var(--muted)] hover:border-[var(--px-edge)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {shortlistedIds.includes(card.id) ? 'Saved' : 'Save'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onInspectCard(card)}
                    className="px-btn-quiet px-btn-sm"
                  >
                    Inspect
                  </button>
                  <button
                    type="button"
                    onClick={() => onPrepareForCard(card)}
                    className="px-btn-primary px-btn-sm"
                  >
                    Map gaps
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
