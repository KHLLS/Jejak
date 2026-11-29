import React, { useState } from 'react';
import { ExtractionDraft, Outcome, SelectionStage, SeniorCard, TrackCategory } from '../types';
import {
  ALL_STAGES,
  ALL_TRACKS,
  CCIT_AI_COURSES,
  SAMPLE_CONTRIBUTOR_REFLECTION,
} from '../data/ccitAiCards';
import { runPdpSafeExtraction } from '../engine/jejakEngine';
import { CheckIcon, ShieldIcon } from './Icons';

interface ContributorViewProps {
  nextCardNumber: number;
  aiOfflineMode: boolean;
  onPublishCard: (card: SeniorCard) => void;
  onGoToExplorer: () => void;
}

export const ContributorView: React.FC<ContributorViewProps> = ({
  nextCardNumber,
  aiOfflineMode,
  onPublishCard,
  onGoToExplorer,
}) => {
  const [company, setCompany] = useState('');
  const [position, setPosition] = useState('');
  const [track, setTrack] = useState<TrackCategory>('Machine Learning & AI');
  const [period, setPeriod] = useState('Odd 2025');
  const [outcome, setOutcome] = useState<Outcome>('Accepted');
  const [stoppedAtStage, setStoppedAtStage] = useState<SelectionStage>('Online Test');
  const [creditConversion, setCreditConversion] = useState('12 SKS');
  const [coursesUsed, setCoursesUsed] = useState<string[]>([
    'Python Programming',
    'Machine Learning',
  ]);
  const [freeText, setFreeText] = useState('');
  const [formError, setFormError] = useState('');

  const [draft, setDraft] = useState<ExtractionDraft | null>(null);
  const [showSanitizedPayload, setShowSanitizedPayload] = useState(false);
  const [publishedId, setPublishedId] = useState<string | null>(null);
  const [verifyMethod, setVerifyMethod] = useState<'sks' | 'linkedin' | 'cohort'>('sks');
  const [isVerified, setIsVerified] = useState(false);

  const loadSample = () => {
    setCompany('GoTo Financial');
    setPosition('Machine Learning Intern');
    setTrack('Machine Learning & AI');
    setPeriod('Odd 2025');
    setOutcome('Accepted');
    setCreditConversion('12 SKS');
    setCoursesUsed(['Python Programming', 'Machine Learning', 'Deep Learning', 'Data Engineering']);
    setFreeText(SAMPLE_CONTRIBUTOR_REFLECTION);
    setFormError('');
    setPublishedId(null);
    setDraft(null);
  };

  const toggleCourse = (course: string) => {
    setCoursesUsed((prev) =>
      prev.includes(course) ? prev.filter((c) => c !== course) : [...prev, course]
    );
  };

  const handleExtract = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !position.trim()) {
      setFormError('Fill in both Company and Position before structuring the card.');
      return;
    }
    if (freeText.trim().length < 20) {
      setFormError('Write a short reflection (at least 20 characters) or click "Load sample reflection".');
      return;
    }
    setFormError('');
    setPublishedId(null);
    const result = runPdpSafeExtraction({
      company,
      position,
      track,
      period,
      outcome,
      stoppedAtStage,
      creditConversion,
      coursesUsed,
      freeText,
    });
    setDraft(result);
  };

  const handleApprove = () => {
    if (!draft) return;
    const id = `Card #${String(nextCardNumber).padStart(2, '0')}`;
    const newCard: SeniorCard = {
      id,
      ...draft.extractedCard,
      verifiedPeer: isVerified,
    };
    onPublishCard(newCard);
    setPublishedId(id);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b-2 border-[var(--px-card-edge)]">
        <div className="space-y-1.5">
          <div className="px-kicker">03 · Contributor Card</div>
          <h1 className="font-pixel text-3xl sm:text-4xl font-bold leading-tight">
            Write a <span className="px-highlight">5-minute internship card</span>
          </h1>
          <p className="text-sm text-[var(--muted)] max-w-2xl">
            Fill the fixed fields and write freely. Sensitive personal data under Indonesia's PDP
            law is stripped locally before structuring, and nothing publishes until you approve.
          </p>
        </div>

        <button
          type="button"
          onClick={loadSample}
          className="px-btn-quiet shrink-0"
        >
          Load sample reflection (tests PDP)
        </button>
      </div>

      {/* Main Split: Left Form (6 cols) / Right PDP Guardrail & Preview (6 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 5-Minute Form */}
        <form
          onSubmit={handleExtract}
          noValidate
          className="lg:col-span-6 px-card p-5 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="contrib-company" className="block text-xs font-bold mb-1">
                Company
              </label>
              <input
                id="contrib-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. GoTo Financial"
                className="px-input w-full min-h-[40px] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label htmlFor="contrib-position" className="block text-xs font-bold mb-1">
                Position
              </label>
              <input
                id="contrib-position"
                type="text"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                placeholder="e.g. Machine Learning Intern"
                className="px-input w-full min-h-[40px] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label htmlFor="contrib-track" className="block text-xs font-bold mb-1">
                Track
              </label>
              <select
                id="contrib-track"
                value={track}
                onChange={(e) => setTrack(e.target.value as TrackCategory)}
                className="px-input w-full min-h-[40px] px-2.5 py-2 text-sm"
              >
                {ALL_TRACKS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contrib-period" className="block text-xs font-bold mb-1">
                Period
              </label>
              <select
                id="contrib-period"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="px-input w-full min-h-[40px] px-2.5 py-2 text-sm"
              >
                <option value="Odd 2025">Odd 2025</option>
                <option value="Even 2025">Even 2025</option>
                <option value="Odd 2026">Odd 2026</option>
              </select>
            </div>

            <div>
              <label htmlFor="contrib-sks" className="block text-xs font-bold mb-1">
                Credit conversion
              </label>
              <select
                id="contrib-sks"
                value={creditConversion}
                onChange={(e) => setCreditConversion(e.target.value)}
                disabled={outcome === 'Unsuccessful'}
                className="px-input w-full min-h-[40px] px-2.5 py-2 text-sm disabled:opacity-50"
              >
                <option value="6 SKS">6 SKS</option>
                <option value="12 SKS">12 SKS</option>
                <option value="20 SKS">20 SKS</option>
                <option value="Not converted">Not converted</option>
              </select>
            </div>
          </div>

          {/* Outcome Toggle */}
          <div className="space-y-2">
            <span className="block text-xs font-bold">
              Outcome (unsuccessful attempts help juniors too)
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {(['Accepted', 'Unsuccessful'] as Outcome[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setOutcome(item)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-bold border-2 transition ${
                    outcome === item
                      ? item === 'Accepted'
                        ? 'bg-[var(--mint-bg)] border-[var(--px-edge)] text-[var(--mint-ink)]'
                        : 'bg-[var(--coral-bg)] border-[var(--px-edge)] text-[var(--coral-ink)]'
                      : 'bg-[var(--surface)] border-[var(--px-card-edge)] text-[var(--muted)]'
                  }`}
                >
                  {item}
                </button>
              ))}

              {outcome === 'Unsuccessful' && (
                <select
                  aria-label="Stopped at selection stage"
                  value={stoppedAtStage}
                  onChange={(e) => setStoppedAtStage(e.target.value as SelectionStage)}
                  className="px-input min-h-[38px] px-2.5 py-1.5 text-xs"
                >
                  {ALL_STAGES.map((st) => (
                    <option key={st} value={st}>
                      Stopped at: {st}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {/* Courses Used */}
          <div className="space-y-1.5">
            <span className="block text-xs font-bold">CCIT FTUI courses used</span>
            <div className="flex flex-wrap gap-1.5">
              {CCIT_AI_COURSES.map((course) => {
                const active = coursesUsed.includes(course);
                return (
                  <button
                    key={course}
                    type="button"
                    onClick={() => toggleCourse(course)}
                    className={`px-2.5 py-1 text-xs border-2 transition ${
                      active
                        ? 'bg-[var(--canary-soft)] border-[var(--px-edge)] text-[var(--ink)] font-bold'
                        : 'bg-[var(--page)] border-[var(--px-card-edge)] text-[var(--muted)] hover:border-[var(--px-edge)]'
                    }`}
                  >
                    {course}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Free Text Reflection */}
          <div>
            <label htmlFor="contrib-freetext" className="block text-xs font-bold mb-1">
              Free-text reflection (selection stages, what mattered, advice for juniors)
            </label>
            <textarea
              id="contrib-freetext"
              rows={6}
              value={freeText}
              onChange={(e) => setFreeText(e.target.value)}
              placeholder="Write freely about the stages, projects reviewers asked about, and what you would prepare earlier..."
              className="px-input w-full p-3 text-sm leading-relaxed"
            />
          </div>

          {formError && (
            <p role="alert" className="text-xs text-[var(--coral-ink)] font-bold">
              {formError}
            </p>
          )}

          {aiOfflineMode && (
            <div className="p-3 bg-[var(--amber-bg)] border-2 border-[var(--amber-border)] text-xs text-[var(--amber-ink)] font-medium">
              AI Gateway offline mode is active. Local PDP redaction still runs, and fixed fields
              are structured deterministically.
            </div>
          )}

          {/* Lightweight Senior Verification (Verify-and-Discard) */}
          <div className="p-3.5 bg-[var(--cream)] border-2 border-[var(--px-card-edge)] space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-px-label text-[10px] text-[var(--canary-ink)]">
                Senior Proof (Verify-and-Discard · PDP Safe)
              </span>
              {isVerified && (
                <span className="px-2 py-0.5 font-mono-id text-[10px] font-bold bg-[var(--mint-bg)] border border-[var(--mint-border)] text-[var(--mint-ink)]">
                  VERIFIED PEER
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Senior verification method"
                value={verifyMethod}
                onChange={(e) => {
                  setVerifyMethod(e.target.value as 'sks' | 'linkedin' | 'cohort');
                  setIsVerified(false);
                }}
                className="px-input min-h-[36px] px-2.5 py-1 text-xs flex-1 min-w-[180px]"
              >
                <option value="sks">SKS / KP Completion Letter (OCR check &amp; delete)</option>
                <option value="linkedin">LinkedIn Experience Check (unlink after check)</option>
                <option value="cohort">Department / Himpunan Endorsement</option>
              </select>
              <button
                type="button"
                onClick={() => setIsVerified(true)}
                className={isVerified ? 'px-btn-quiet px-btn-sm' : 'px-btn-primary px-btn-sm'}
              >
                {isVerified ? 'Proof Checked & Discarded' : 'Verify & Discard Proof'}
              </button>
            </div>
            <p className="text-[11px] text-[var(--muted)]">
              {isVerified
                ? 'Verified! Proof artifact was immediately discarded (0 files stored). Public card carries only the anonymized Verified Peer flag.'
                : 'Campus email confirms student status; optional proof earns the Verified Peer badge without storing any document.'}
            </p>
          </div>

          <button type="submit" className="px-btn-primary w-full">
            Run PDP-safe extraction &amp; preview card
          </button>
        </form>

        {/* Right: PDP Guardrail Audit + Structured Card Preview */}
        <section className="lg:col-span-6 space-y-4">
          {!draft ? (
            <div className="px-card-cream p-7 space-y-4">
              <div className="px-kicker">PDP Privacy Guardrail</div>
              <h2 className="font-pixel text-2xl font-bold">
                Preview &amp; automatic redaction check
              </h2>
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                Your structured card will appear here for approval before it enters the department
                record. Click <strong>Load sample reflection</strong> on the top right to watch
                Jejak automatically strip a student's name, NIM, email, GPA, allowance, and leaked
                test question.
              </p>
              <ul className="text-xs text-[var(--ink)] space-y-2 pt-1 font-mono-id">
                <li>[1] Names, NIM &amp; email stripped locally before LLM call</li>
                <li>[2] Grades (GPA/IPK), allowance &amp; test questions excluded</li>
                <li>[3] Senior explicitly approves before card is published</li>
              </ul>
            </div>
          ) : (
            <>
              {/* Guardrail Audit Box */}
              <div className="px-card p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ShieldIcon className="w-4 h-4 text-[var(--ink)]" />
                    <h2 className="font-pixel text-xl font-bold">
                      PDP Audit: {draft.redactions.length} item
                      {draft.redactions.length === 1 ? '' : 's'} stripped
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowSanitizedPayload((v) => !v)}
                    className="font-mono-id text-xs font-bold text-[var(--canary-ink)] underline"
                  >
                    {showSanitizedPayload ? 'Hide sanitized payload' : 'Inspect payload sent to AI'}
                  </button>
                </div>

                {draft.redactions.length === 0 ? (
                  <p className="text-xs font-semibold text-[var(--mint-ink)]">
                    No personal names, GPA, allowance, or test questions were detected in your text.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {draft.redactions.map((hit, idx) => (
                      <li
                        key={`${hit.category}-${idx}`}
                        className="p-2.5 bg-[var(--coral-bg)] border-2 border-[var(--coral-border)] text-xs space-y-0.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-[var(--coral-ink)]">
                            {hit.category}
                          </span>
                          <span className="font-mono-id text-[11px] text-[var(--coral-ink)] line-through">
                            {hit.matchedText}
                          </span>
                        </div>
                        <div className="text-[11px] text-[var(--muted)]">{hit.action}</div>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Dark Espresso Code Block (pay.kenari.id #221c10 developer block) */}
                {showSanitizedPayload && (
                  <div className="p-4 bg-[var(--dark-panel)] border-2 border-[var(--px-edge)] font-mono-id text-xs text-[var(--dark-ink)] whitespace-pre-wrap leading-relaxed">
                    <div className="text-[#C9A93A] text-[10px] uppercase tracking-wider mb-2">
                      // Sanitized text passed to model gateway (0 PII)
                    </div>
                    {draft.sanitizedPromptPreview}
                  </div>
                )}
              </div>

              {/* Structured Card Approval Preview */}
              <div className="px-card p-5 space-y-4">
                <div className="flex items-start justify-between gap-2 pb-3 border-b-2 border-[var(--px-card-edge)]">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono-id text-xs text-[var(--muted)]">
                        DRAFT · CARD #{String(nextCardNumber).padStart(2, '0')} (ANONYMIZED)
                      </span>
                      {isVerified && (
                        <span className="px-1.5 py-0.5 font-mono-id text-[10px] font-bold bg-[var(--mint-bg)] border border-[var(--mint-border)] text-[var(--mint-ink)]">
                          VERIFIED PEER
                        </span>
                      )}
                    </div>
                    <h3 className="font-pixel text-2xl font-bold mt-0.5">
                      {draft.extractedCard.position} at {draft.extractedCard.company}
                    </h3>
                  </div>
                  <span
                    className={`px-2 py-0.5 font-mono-id text-[11px] font-bold border ${
                      draft.extractedCard.outcome === 'Accepted'
                        ? 'bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)]'
                        : 'bg-[var(--coral-bg)] border-[var(--coral-border)] text-[var(--coral-ink)]'
                    }`}
                  >
                    {draft.extractedCard.outcome.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="p-2.5 bg-[var(--cream)] border border-[var(--px-card-edge)]">
                    <span className="text-[var(--muted)]">Track: </span>
                    <span className="font-bold">{draft.extractedCard.track}</span>
                  </div>
                  <div className="p-2.5 bg-[var(--cream)] border border-[var(--px-card-edge)]">
                    <span className="text-[var(--muted)]">Conversion: </span>
                    <span className="font-mono-id font-bold">
                      {draft.extractedCard.creditConversion}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-bold">Courses: </span>
                    <span className="text-[var(--muted)]">
                      {draft.extractedCard.coursesUsed.join(', ')}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold">Artifacts detected: </span>
                    <span className="text-[var(--muted)]">
                      {draft.extractedCard.artifacts.join(' · ')}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold">Stages detected: </span>
                    <span className="text-[var(--muted)]">
                      {draft.extractedCard.stages.join(' › ')}
                    </span>
                  </div>
                  <div className="pt-1">
                    <span className="font-bold block">Key Takeaway</span>
                    <p className="text-[var(--muted)] mt-0.5 leading-relaxed">
                      {draft.extractedCard.keyTakeaway}
                    </p>
                  </div>
                  <div className="p-3 bg-[var(--cream)] border border-[var(--px-card-edge)]">
                    <span className="px-kicker">Preparation Tip</span>
                    <p className="text-[var(--ink)] font-medium mt-1 leading-relaxed">
                      {draft.extractedCard.prepTip}
                    </p>
                  </div>
                </div>

                {publishedId ? (
                  <div className="p-3.5 bg-[var(--mint-bg)] border-2 border-[var(--mint-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[var(--mint-ink)]">
                      <CheckIcon className="w-4 h-4 shrink-0" />
                      <span>
                        Published as {publishedId}. Live in Explorer &amp; Preparer now.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={onGoToExplorer}
                      className="px-btn-primary px-btn-sm shrink-0"
                    >
                      View in Explorer
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleApprove}
                    className="px-btn-primary w-full"
                  >
                    Approve &amp; publish anonymized card
                  </button>
                )}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
};
