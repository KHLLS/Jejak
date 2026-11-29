import React, { useEffect } from 'react';
import { SeniorCard } from '../types';
import { CheckIcon, CloseIcon, ShieldIcon } from './Icons';

interface SeniorCardDrawerProps {
  card: SeniorCard | null;
  onClose: () => void;
  onPrepareForCard: (card: SeniorCard) => void;
}

export const SeniorCardDrawer: React.FC<SeniorCardDrawerProps> = ({
  card,
  onClose,
  onPrepareForCard,
}) => {
  useEffect(() => {
    if (!card) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [card, onClose]);

  if (!card) return null;

  const isAccepted = card.outcome === 'Accepted';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1F1A10]/45"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-card-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[var(--surface)] h-full overflow-y-auto border-l-4 border-[var(--px-edge)] p-6 flex flex-col justify-between gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-[var(--px-card-edge)]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-id text-xs font-semibold text-[var(--muted)]">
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
                {card.isUserSubmitted && (
                  <span className="px-2 py-0.5 font-mono-id text-[11px] font-semibold bg-[var(--canary-soft)] border border-[var(--px-edge)] text-[var(--ink)]">
                    NEW IN SESSION
                  </span>
                )}
              </div>
              <h2 id="drawer-card-title" className="font-pixel text-3xl font-bold mt-2 leading-tight">
                {card.position}
              </h2>
              <p className="text-sm text-[var(--muted)] mt-1">
                {card.company} · {card.sector} · {card.period}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close senior card details"
              className="px-btn-quiet px-btn-sm !min-w-[40px] !px-2"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Structured Metadata */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-[var(--cream)] border-2 border-[var(--px-card-edge)]">
              <div className="font-px-label text-[10px] text-[var(--muted)]">Track</div>
              <div className="font-bold mt-1 text-sm">{card.track}</div>
            </div>
            <div className="p-3 bg-[var(--cream)] border-2 border-[var(--px-card-edge)]">
              <div className="font-px-label text-[10px] text-[var(--muted)]">Credit Conversion</div>
              <div className="font-bold mt-1 text-sm font-mono-id">{card.creditConversion}</div>
            </div>
          </div>

          {/* Vertical Pixel Trajectory Timeline */}
          <div className="space-y-4">
            <div className="px-kicker">Senior Trajectory</div>

            <ol className="relative border-l-2 border-[var(--px-edge)] ml-2 space-y-5 pl-5">
              <li>
                <span className="absolute -left-[6px] top-1 w-2.5 h-2.5 bg-[var(--canary)] border border-[var(--px-edge)]" />
                <div className="text-xs font-bold text-[var(--ink)]">CCIT FTUI Courses Used</div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {card.coursesUsed.map((c) => (
                    <span
                      key={c}
                      className="px-2 py-1 text-xs bg-[var(--page)] border border-[var(--px-edge)] font-medium"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </li>

              <li>
                <span className="absolute -left-[6px] top-1 w-2.5 h-2.5 bg-[var(--canary)] border border-[var(--px-edge)]" />
                <div className="text-xs font-bold text-[var(--ink)]">Portfolio Artifacts Shown</div>
                {card.artifacts.length > 0 ? (
                  <ul className="mt-1.5 space-y-1.5">
                    {card.artifacts.map((art) => (
                      <li key={art} className="text-xs text-[var(--muted)] flex items-start gap-2">
                        <CheckIcon className="w-3.5 h-3.5 text-[var(--mint-ink)] shrink-0 mt-0.5" />
                        <span>{art}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-[var(--muted)] mt-1">
                    No public portfolio repository listed at the time of application.
                  </p>
                )}
              </li>

              <li>
                <span className="absolute -left-[6px] top-1 w-2.5 h-2.5 bg-[var(--canary)] border border-[var(--px-edge)]" />
                <div className="text-xs font-bold text-[var(--ink)]">Selection Pipeline</div>
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  {card.stages.map((stage, i) => {
                    const isStopped = !isAccepted && card.stoppedAtStage === stage;
                    return (
                      <React.Fragment key={stage}>
                        <span
                          className={`px-2 py-1 text-xs border-2 ${
                            isStopped
                              ? 'bg-[var(--coral-bg)] border-[var(--coral-ink)] text-[var(--coral-ink)] font-bold'
                              : 'bg-[var(--surface)] border-[var(--px-card-edge)] text-[var(--ink)] font-medium'
                          }`}
                        >
                          {stage}
                        </span>
                        {i < card.stages.length - 1 && (
                          <span className="font-mono-id text-xs text-[var(--muted)]" aria-hidden="true">
                            ›
                          </span>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </li>
            </ol>
          </div>

          {/* Reflections */}
          <div className="space-y-3 pt-2 border-t-2 border-[var(--px-card-edge)]">
            <div>
              <div className="text-xs font-bold text-[var(--ink)]">Key Takeaway</div>
              <p className="text-sm text-[var(--muted)] leading-relaxed mt-1">
                {card.keyTakeaway}
              </p>
            </div>
            <div className="p-3.5 bg-[var(--cream)] border-2 border-[var(--px-edge)]">
              <div className="px-kicker">Preparation Advice</div>
              <p className="text-sm text-[var(--ink)] font-medium leading-relaxed mt-1.5">
                {card.prepTip}
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions + PDP Note */}
        <div className="space-y-3 pt-4 border-t-2 border-[var(--px-card-edge)]">
          <button
            type="button"
            onClick={() => {
              onPrepareForCard(card);
              onClose();
            }}
            className="px-btn-primary w-full"
          >
            Map my gaps for {card.company}
          </button>
          <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
            <ShieldIcon className="w-4 h-4 text-[var(--ink)] shrink-0" />
            <span>Anonymized peer record. Grades, allowance, and test questions are never stored.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
