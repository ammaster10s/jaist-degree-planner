import React, { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Award,
  CheckCircle2,
  ShieldCheck,
  X,
} from 'lucide-react';
import type {
  CourseDivision,
  EnrollmentStatus,
  PlannerBoard,
  RoadmapTermSlot,
} from '../types/planner';
import type { HoverAnchorRect } from './CourseHoverCard';
import type { BoardEvaluation, EvaluatedEntry } from '../utils/creditEngine';
import { DIVISION_META, TRACK_RULES } from '../utils/divisionMeta';

interface CreditLedgerPaneProps {
  className?: string;
  board: PlannerBoard;
  evaluation: BoardEvaluation;
  roadmapSlots: RoadmapTermSlot[];
  highlightedDivision: CourseDivision | null;
  isDraggingCatalogCourse: boolean;
  onDropOfferingToLedger: (offeringId: string, slotId: string) => void;
  onCycleEntryStatus: (entryId: string) => void;
  onRemoveEntry: (entryId: string) => void;
  onJumpToSlot: (slotId: string) => void;
  onSwitchMinorOrIntern: (targetCode: 'S401' | 'S402') => void;
  onHoverOffering?: (
    offeringId: string | null,
    div: CourseDivision | null,
    anchorRect?: HoverAnchorRect | null
  ) => void;
  onQuickFilterDivision?: (div: CourseDivision) => void;
}

const DISPLAY_BUCKETS: CourseDivision[] = [
  'ReqA',
  'ReqB',
  'Bsc',
  'Tech',
  'Intr',
  'GLA',
  'GE',
  'Opt',
];

const STATUS_LABELS: Record<EnrollmentStatus, string> = {
  planned: 'Planned',
  'in-progress': 'Taking',
  completed: 'Earned',
};

export const CreditLedgerPane: React.FC<CreditLedgerPaneProps> = ({
  className = '',
  board,
  evaluation,
  roadmapSlots,
  highlightedDivision,
  isDraggingCatalogCourse,
  onDropOfferingToLedger,
  onCycleEntryStatus,
  onRemoveEntry,
  onJumpToSlot,
  onSwitchMinorOrIntern,
  onHoverOffering,
}) => {
  const [dragOverBucket, setDragOverBucket] = useState<CourseDivision | 'ANY' | null>(
    null
  );

  const trackRule = TRACK_RULES[board.track];
  const slotMap = new Map(roadmapSlots.map((s) => [s.slotId, s]));

  const handleDragOver = (e: React.DragEvent, bucket: CourseDivision | 'ANY') => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    if (dragOverBucket !== bucket) {
      setDragOverBucket(bucket);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOverBucket(null);
    const payload = e.dataTransfer.getData('application/x-jaist-offering');
    if (!payload) return;
    try {
      const parsed = JSON.parse(payload) as { offeringId: string; slotId: string };
      if (parsed.offeringId && parsed.slotId) {
        onDropOfferingToLedger(parsed.offeringId, parsed.slotId);
      }
    } catch {
      // Ignore malformed drop payload
    }
  };

  const renderCreditCells = (divKey: CourseDivision) => {
    const bucket = evaluation.buckets[divKey];
    if (divKey === 'Opt') return null;

    // Determine how many discrete 1-credit cells to draw:
    let targetSlots = 0;
    if (divKey === 'ReqA') {
      targetSlots = trackRule.reqACredits;
    } else if (divKey === 'ReqB') {
      targetSlots = 4;
    } else if (divKey === 'Bsc') {
      targetSlots = Math.max(6, bucket.countedCredits);
    } else if (divKey === 'Tech') {
      const otherElectives =
        evaluation.buckets.Bsc.countedCredits +
        evaluation.buckets.Intr.countedCredits +
        evaluation.buckets.GLA.countedCredits +
        evaluation.buckets.GE.countedCredits;
      const neededFromTech = Math.max(4, evaluation.electiveTarget - otherElectives);
      targetSlots = Math.max(neededFromTech, bucket.countedCredits);
    } else if (divKey === 'Intr' || divKey === 'GLA') {
      targetSlots = 4;
    } else if (divKey === 'GE') {
      targetSlots = 2;
    }

    const totalCells = targetSlots + bucket.overflowCredits;
    const cells: React.ReactNode[] = [];

    for (let i = 0; i < totalCells; i += 1) {
      const isFilled = i < bucket.countedCredits;
      const isOverflow = i >= targetSlots;
      const cls = [
        'credit-unit-cell',
        isFilled ? `credit-unit-cell-filled-${divKey}` : '',
        isOverflow ? 'credit-unit-cell-overflow' : '',
      ]
        .filter(Boolean)
        .join(' ');
      cells.push(
        <span
          key={i}
          className={cls}
          title={
            isOverflow
              ? 'Overflow credit — exceeds division cap and does not count toward degree completion'
              : isFilled
              ? `Counted ${divKey} credit (${i + 1} of ${bucket.countedCredits})`
              : `Open ${divKey} credit slot`
          }
        />
      );
    }

    return <div className="credit-cells-bar">{cells}</div>;
  };

  const renderEntryRow = (ev: EvaluatedEntry) => {
    const slot = slotMap.get(ev.entry.roadmapSlotId);
    const hasClash = ev.clashesWith.length > 0;
    const hasOverflow = ev.overflowCredits > 0;
    const isCompleted = ev.entry.status === 'completed';

    const rowClasses = [
      'slotted-entry-row',
      isCompleted ? 'slotted-entry-completed' : '',
      hasOverflow && !hasClash ? 'slotted-entry-overflow' : '',
      hasClash ? 'slotted-entry-clash' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div
        key={ev.entry.entryId}
        className={rowClasses}
        onMouseEnter={(e) => {
          if (!onHoverOffering) return;
          const rect = e.currentTarget.getBoundingClientRect();
          onHoverOffering(ev.offering.id, ev.effectiveDivision, {
            top: rect.top,
            bottom: rect.bottom,
            left: rect.left,
            right: rect.right,
            width: rect.width,
            height: rect.height,
          });
        }}
        onMouseLeave={() => onHoverOffering?.(null, null, null)}
      >
        <div className="slotted-main-line">
          <div className="slotted-title-wrap">
            <span className="slip-code">{ev.offering.code}</span>
            <span className="slotted-title">{ev.offering.title}</span>
          </div>

          <div className="slotted-controls">
            <span className="code-mono" style={{ fontSize: '0.73rem', fontWeight: 700 }}>
              {ev.countedCredits === ev.offering.credits
                ? `${ev.countedCredits}cr`
                : `${ev.countedCredits}/${ev.offering.credits}cr`}
            </span>

            {slot && (
              <button
                type="button"
                className="term-jump-pill"
                onClick={() => onJumpToSlot(slot.slotId)}
                title={`Jump left timetable to ${slot.calendarLabel}`}
              >
                {slot.monthBadge}
              </button>
            )}

            <button
              type="button"
              className={`status-cycle-btn status-cycle-btn-${ev.entry.status}`}
              onClick={() => onCycleEntryStatus(ev.entry.entryId)}
              title="Click to cycle status: Planned → Taking → Earned"
            >
              {STATUS_LABELS[ev.entry.status]}
            </button>

            <button
              type="button"
              className="remove-entry-btn"
              onClick={() => onRemoveEntry(ev.entry.entryId)}
              title={`Remove ${ev.offering.code} from board`}
              aria-label={`Remove ${ev.offering.code}`}
            >
              <X size={13} strokeWidth={2} />
            </button>
          </div>
        </div>

        {ev.reasons.length > 0 && (
          <div
            className={`entry-warning-line ${
              hasClash || ev.isDuplicateBaseCode || ev.isTrackMismatch
                ? 'entry-warning-danger'
                : ''
            }`}
          >
            <AlertTriangle size={12} strokeWidth={2} />
            <span>{ev.reasons.join(' · ')}</span>
          </div>
        )}
      </div>
    );
  };

  const activeMinorRole = evaluation.buckets.ReqB.entries.some(
    (e) => e.offering.requiredRole === 'S402'
  )
    ? 'S402'
    : 'S401';

  return (
    <aside
      className={`pane-sheet ledger-drop-zone ${
        dragOverBucket || isDraggingCatalogCourse ? 'ledger-drop-zone-active' : ''
      } ${className}`.trim()}
      aria-label="Appendix Table 1 and 2 credit requirement slots"
      onDragOver={(e) => handleDragOver(e, 'ANY')}
      onDragLeave={() => setDragOverBucket(null)}
      onDrop={handleDrop}
    >
      <div className="pane-header">
        <div>
          <h2 className="pane-heading">
            Appendix Table 1 &amp; 2 Credit Slots ({board.major})
          </h2>
          <p className="pane-subtext">
            Drop courses anywhere below — caps enforce{' '}
            <strong>GE ≤ 2, GLA ≤ 4, Intr ≤ 4, Bsc ≥ 6</strong> automatically.
          </p>
        </div>

        <div className="code-mono pane-header-tally">
          <div style={{ fontSize: '0.94rem', fontWeight: 700 }}>
            {evaluation.totalCounted} / {evaluation.totalTarget} cr
          </div>
          <div style={{ fontSize: '0.71rem', color: 'var(--ink-secondary)' }}>
            Electives: {evaluation.electiveCounted} / {evaluation.electiveTarget} cr
          </div>
        </div>
      </div>

      <div className="pane-scroll-body">
        {/* Year-1 Research Proposal Milestone Gate (Section VII.3.2(3)) */}
      <div className="proposal-gate-box">
        <div className="proposal-gate-header">
          <h3 className="proposal-gate-title">
            <ShieldCheck size={15} strokeWidth={1.75} />
            Year-1 Research Proposal Gate ({evaluation.proposalGate.deadlineLabel})
          </h3>
          <span
            className={`stamp-badge ${
              evaluation.proposalGate.ready ? 'stamp-Tech' : 'stamp-Intr'
            }`}
          >
            {evaluation.proposalGate.ready ? 'ELIGIBLE' : 'INCOMPLETE'}
          </span>
        </div>

        <div className="proposal-checks">
          <span
            className={`check-chip ${
              evaluation.proposalGate.hasS101 && evaluation.proposalGate.hasS102
                ? 'check-chip-pass'
                : ''
            }`}
          >
            <span className="code-mono">S101+S102</span>:{' '}
            {evaluation.proposalGate.hasS101 && evaluation.proposalGate.hasS102
              ? 'Planned'
              : 'Missing'}
          </span>
          <span
            className={`check-chip ${
              evaluation.proposalGate.year1BscCredits >= 6 ? 'check-chip-pass' : ''
            }`}
          >
            Yr 1 Bsc:{' '}
            <span className="code-mono">
              {evaluation.proposalGate.year1BscCredits}/6 cr
            </span>
          </span>
          <span
            className={`check-chip ${
              evaluation.proposalGate.year1EligibleTotalCredits >= 10
                ? 'check-chip-pass'
                : ''
            }`}
          >
            Yr 1 Electives:{' '}
            <span className="code-mono">
              {evaluation.proposalGate.year1EligibleTotalCredits}/10 cr
            </span>
          </span>
        </div>

        {/* Sub-track or Certificate Checks */}
        {evaluation.subTrackStatus.fiveD && (
          <div className="proposal-checks">
            <span
              className={`check-chip ${
                evaluation.subTrackStatus.fiveD.ready ? 'check-chip-pass' : ''
              }`}
            >
              5D Internal Progression (Bsc+Tech+≤2 Intr):{' '}
              <span className="code-mono">
                {evaluation.subTrackStatus.fiveD.specialtyCredits}/18 cr
              </span>
            </span>
          </div>
        )}

        {evaluation.subTrackStatus.jaistHuman && (
          <div className="proposal-checks">
            <span
              className={`check-chip ${
                evaluation.subTrackStatus.jaistHuman.hasEthics ? 'check-chip-pass' : ''
              }`}
            >
              Ethics (<span className="code-mono">I493/I661</span>):{' '}
              {evaluation.subTrackStatus.jaistHuman.hasEthics ? 'OK' : 'Needed'}
            </span>
            <span
              className={`check-chip ${
                evaluation.subTrackStatus.jaistHuman.hasDataPrac
                  ? 'check-chip-pass'
                  : ''
              }`}
            >
              Data Prac (<span className="code-mono">I494/I662</span>):{' '}
              {evaluation.subTrackStatus.jaistHuman.hasDataPrac ? 'OK' : 'Needed'}
            </span>
            <span
              className={`check-chip ${
                evaluation.subTrackStatus.jaistHuman.completedFields.length >= 2
                  ? 'check-chip-pass'
                  : ''
              }`}
            >
              4-Fields (Lec+Prac):{' '}
              <span className="code-mono">
                {evaluation.subTrackStatus.jaistHuman.completedFields.length}/2
              </span>{' '}
              fields
            </span>
          </div>
        )}

        {evaluation.subTrackStatus.coCreationCount >= 2 && (
          <div className="proposal-checks">
            <span
              className={`check-chip ${
                evaluation.subTrackStatus.coCreationReady ? 'check-chip-pass' : ''
              }`}
            >
              <Award size={12} strokeWidth={1.75} />
              Co-Creation AI Certificate:{' '}
              <span className="code-mono">
                {evaluation.subTrackStatus.coCreationCount}/3
              </span>{' '}
              courses
            </span>
          </div>
        )}
      </div>

      {/* Division Slot Buckets */}
      <div className="buckets-stack">
        {DISPLAY_BUCKETS.map((divKey) => {
          const bucket = evaluation.buckets[divKey];
          if (divKey === 'Opt' && bucket.entries.length === 0) {
            return null;
          }

          const meta = DIVISION_META[divKey];
          const isHighlighted =
            highlightedDivision === divKey || dragOverBucket === divKey;

          let tallyText = `${bucket.countedCredits} cr`;
          if (divKey === 'ReqA') {
            tallyText = `${bucket.countedCredits} / ${trackRule.reqACredits} cr`;
          } else if (divKey === 'ReqB') {
            tallyText = `${bucket.countedCredits} / 4 cr`;
          } else if (divKey === 'Bsc') {
            tallyText = `${bucket.countedCredits} / 6+ cr`;
          } else if (meta.cap !== null) {
            tallyText = `${bucket.countedCredits} / ≤${meta.cap} cr`;
          }

          return (
            <div
              key={divKey}
              className={`division-bucket ${
                isHighlighted ? 'division-bucket-target' : ''
              }`}
              onDragOver={(e) => {
                e.stopPropagation();
                handleDragOver(e, divKey);
              }}
            >
              <div className="bucket-header">
                <div className="bucket-title-group">
                  <span className={`stamp-badge stamp-${divKey}`}>
                    {meta.shortLabel}
                  </span>
                  <h3 className="bucket-heading">{meta.fullLabel}</h3>
                </div>

                <div className="bucket-tally">
                  <span>{tallyText}</span>
                  {bucket.overflowCredits > 0 && (
                    <span
                      style={{
                        color: 'var(--state-warn-ink)',
                        fontSize: '0.7rem',
                      }}
                    >
                      (+{bucket.overflowCredits} over)
                    </span>
                  )}
                  {(divKey === 'ReqA' || divKey === 'ReqB' || divKey === 'Bsc') &&
                    (bucket.satisfied ? (
                      <CheckCircle2
                        size={14}
                        strokeWidth={2}
                        color="var(--state-done-ink)"
                      />
                    ) : (
                      <AlertCircle
                        size={14}
                        strokeWidth={2}
                        color="var(--state-warn-ink)"
                      />
                    ))}
                </div>
              </div>

              <div className="bucket-rule-row">
                <div className="bucket-rule-note">{meta.ruleSummary}</div>
                {divKey === 'ReqB' && (
                  <div className="segmented-group">
                    <button
                      type="button"
                      className={`seg-btn ${
                        activeMinorRole === 'S401' ? 'seg-btn-active' : ''
                      }`}
                      style={{ padding: '0.1rem 0.35rem', fontSize: '0.72rem' }}
                      onClick={() => onSwitchMinorOrIntern('S401')}
                      title="Use S401 Minor Research Project (2 cr)"
                    >
                      S401 Minor
                    </button>
                    <button
                      type="button"
                      className={`seg-btn ${
                        activeMinorRole === 'S402' ? 'seg-btn-active' : ''
                      }`}
                      style={{ padding: '0.1rem 0.35rem', fontSize: '0.72rem' }}
                      onClick={() => onSwitchMinorOrIntern('S402')}
                      title="Use S402 Internship (2 cr) instead of Minor Research"
                    >
                      S402 Intern
                    </button>
                  </div>
                )}
              </div>

              {renderCreditCells(divKey)}

              <div className="bucket-entries-list">
                {bucket.entries.map((ev) => renderEntryRow(ev))}

                {divKey === 'Bsc' && bucket.countedCredits < 6 && (
                  <div className="empty-slot-prompt">
                    <span>
                      Drag a <strong>Bsc</strong> course from the timetable ({6 - bucket.countedCredits}{' '}
                      more cr required)
                    </span>
                    <span className="code-mono">Min 6 cr</span>
                  </div>
                )}

                {bucket.entries.length === 0 && divKey !== 'Bsc' && (
                  <div className="empty-slot-prompt">
                    <span>
                      Drop <strong>{meta.shortLabel}</strong> courses here from any term
                    </span>
                    <span className="code-mono">
                      {meta.cap !== null ? `Max ${meta.cap} cr` : 'No cap'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </aside>
  );
};
