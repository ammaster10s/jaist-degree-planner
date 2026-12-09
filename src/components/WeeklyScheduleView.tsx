import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarArrowDown,
  Clock,
  Printer,
  X,
} from 'lucide-react';
import { PERIOD_TIMES } from '../data/jaistCatalog2026';
import type {
  CourseDivision,
  PeriodNum,
  PlannerBoard,
  RoadmapTermSlot,
  Weekday,
} from '../types/planner';
import {
  downloadTermIcs,
  generateTermIcs,
  getEnrolledOfferingsForSlot,
  getExamInfoForOffering,
  getOfficialCalendarForSlot,
} from '../utils/calendarExport';
import { type BoardEvaluation, resolveDivisionForMajor } from '../utils/creditEngine';
import { DIVISION_META } from '../utils/divisionMeta';
import type { HoverAnchorRect } from './CourseHoverCard';

interface WeeklyScheduleViewProps {
  board: PlannerBoard;
  evaluation: BoardEvaluation;
  roadmapSlots: RoadmapTermSlot[];
  activeSlot: RoadmapTermSlot;
  onRemoveEntry: (entryId: string) => void;
  onHoverOffering: (
    offeringId: string | null,
    div: CourseDivision | null,
    anchorRect?: HoverAnchorRect | null
  ) => void;
  onSwitchToTimetable: () => void;
}

const WEEKDAYS: Weekday[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const ALL_PERIODS: PeriodNum[] = [1, 2, 3, 4, 5];

export const WeeklyScheduleView: React.FC<WeeklyScheduleViewProps> = ({
  board,
  evaluation,
  roadmapSlots,
  activeSlot,
  onRemoveEntry,
  onHoverOffering,
  onSwitchToTimetable,
}) => {
  const [includeTutorials, setIncludeTutorials] = useState(true);
  const [includeExams, setIncludeExams] = useState(true);
  const [applySubstituteDays, setApplySubstituteDays] = useState(true);
  const [exportFeedback, setExportFeedback] = useState<string | null>(null);

  const isJaistHuman = board.subTrack === 'jaist-human';

  const enrolled = useMemo(
    () => getEnrolledOfferingsForSlot(board, evaluation, roadmapSlots, activeSlot),
    [board, evaluation, roadmapSlots, activeSlot]
  );

  const calInfo = useMemo(() => getOfficialCalendarForSlot(activeSlot), [activeSlot]);

  const tutorialCount = useMemo(
    () => enrolled.filter((item) => item.tutorialDay !== null).length,
    [enrolled]
  );

  const examEntries = useMemo(() => {
    return enrolled
      .map((item) => ({
        item,
        exam: getExamInfoForOffering(item.offering, activeSlot),
      }))
      .filter(
        (
          x
        ): x is {
          item: (typeof enrolled)[number];
          exam: { date: string; period: PeriodNum; time: string };
        } => x.exam !== null
      )
      .sort((a, b) =>
        a.exam.date === b.exam.date
          ? a.exam.period - b.exam.period
          : a.exam.date.localeCompare(b.exam.date)
      );
  }, [enrolled, activeSlot]);

  const handleExportIcs = () => {
    const { icsContent, eventCount, filename } = generateTermIcs({
      board,
      evaluation,
      roadmapSlots,
      activeSlot,
      options: {
        includeTutorials,
        includeExams,
        applySubstituteDays,
      },
    });
    downloadTermIcs(icsContent, filename);
    setExportFeedback(`Exported ${eventCount} calendar events to ${filename}`);
    window.setTimeout(() => setExportFeedback(null), 5000);
  };

  if (enrolled.length === 0) {
    return (
      <div className="empty-ledger-state">
        <p style={{ margin: '0 0 0.65rem' }}>
          No courses are slotted in <strong>Term {activeSlot.term} ({activeSlot.monthBadge})</strong> yet.
        </p>
        <button
          type="button"
          className="ledger-btn ledger-btn-vermilion"
          onClick={onSwitchToTimetable}
        >
          Browse Term {activeSlot.term} Timetable to Add Courses
        </button>
      </div>
    );
  }

  return (
    <div className="weekly-export-wrap">
      {/* Export & Tutorial Controls Strip */}
      <div className="weekly-export-bar no-print">
        <div className="weekly-options-group">
          <label className="weekly-check-label">
            <input
              type="checkbox"
              checked={includeTutorials}
              onChange={(e) => setIncludeTutorials(e.target.checked)}
            />
            <span>
              Include Period 3 Tutorials (<span className="code-mono">{tutorialCount}</span>)
            </span>
          </label>

          {calInfo?.isExact2026 && (
            <>
              <label className="weekly-check-label">
                <input
                  type="checkbox"
                  checked={includeExams}
                  onChange={(e) => setIncludeExams(e.target.checked)}
                />
                <span>
                  Include Exam Dates (<span className="code-mono">{examEntries.length}</span>)
                </span>
              </label>

              <label
                className="weekly-check-label"
                title="Skips Winter Break & national holidays and shifts Monday classes onto official JAIST substitute days (e.g. Jan 7 & Jan 13)"
              >
                <input
                  type="checkbox"
                  checked={applySubstituteDays}
                  onChange={(e) => setApplySubstituteDays(e.target.checked)}
                />
                <span>Apply Holidays &amp; Substitute Days</span>
              </label>
            </>
          )}
        </div>

        <div className="weekly-actions-group">
          <button
            type="button"
            className="ledger-btn ledger-btn-vermilion"
            onClick={handleExportIcs}
            disabled={!calInfo}
            title="Download RFC 5545 .ics calendar file for Apple Calendar, Google Calendar, or Outlook"
          >
            <CalendarArrowDown size={14} strokeWidth={1.9} />
            Export .ics Calendar
          </button>

          <button
            type="button"
            className="ledger-btn"
            onClick={() => window.print()}
            title="Print or save weekly timetable as PDF"
          >
            <Printer size={14} strokeWidth={1.75} />
            Print / PDF
          </button>
        </div>
      </div>

      {exportFeedback && (
        <div className="weekly-feedback-strip no-print" role="status">
          <Clock size={13} strokeWidth={1.9} />
          <span>
            {exportFeedback} — double-click to import into Apple Calendar, or import via
            Google Calendar Settings → Import.
          </span>
        </div>
      )}

      {/* Printable Header (visible cleanly when printing / saving PDF) */}
      <div className="weekly-print-header">
        <strong>
          {board.name} — Term {activeSlot.term} Weekly Schedule ({activeSlot.calendarLabel})
        </strong>
        <span>
          {board.major} · {enrolled.length} courses
          {includeTutorials && tutorialCount > 0
            ? ` · ${tutorialCount} Period 3 tutorials`
            : ''}
        </span>
      </div>

      {/* Personal Mon-Fri x Period 1-5 Calendar Grid (with Period 3 Tutorials!) */}
      <div className="weekly-grid-scroll">
        <table className="weekly-calendar-table">
          <thead>
            <tr>
              <th className="weekly-period-col">Period</th>
              {WEEKDAYS.map((day) => (
                <th key={day}>{day}.</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ALL_PERIODS.map((period) => {
              const isTutorialRow = period === 3;
              if (isTutorialRow && !includeTutorials) {
                return null;
              }
              return (
                <tr
                  key={period}
                  className={isTutorialRow ? 'weekly-tutorial-row' : undefined}
                >
                  <td className="weekly-period-label">
                    <div className="weekly-period-name">
                      {isTutorialRow ? 'Prd 3 · Tutorial' : `Period ${period}`}
                    </div>
                    <div className="code-mono weekly-period-time">
                      {PERIOD_TIMES[period].time}
                    </div>
                  </td>

                  {WEEKDAYS.map((day) => {
                    if (isTutorialRow) {
                      const tutorialsHere = enrolled.filter(
                        (item) => item.tutorialDay === day
                      );
                      return (
                        <td key={`${day}-3`} className="weekly-cell weekly-cell-tutorial">
                          {tutorialsHere.map((item) => {
                            const effDiv = resolveDivisionForMajor(
                              item.offering,
                              board.major,
                              isJaistHuman
                            );
                            return (
                              <div
                                key={`${item.entry.entryId}-tut`}
                                className="weekly-event-card weekly-event-tutorial"
                                onMouseEnter={(e) => {
                                  const rect = e.currentTarget.getBoundingClientRect();
                                  onHoverOffering(item.offering.id, effDiv, {
                                    top: rect.top,
                                    bottom: rect.bottom,
                                    left: rect.left,
                                    right: rect.right,
                                    width: rect.width,
                                    height: rect.height,
                                  });
                                }}
                                onMouseLeave={() => onHoverOffering(null, null, null)}
                              >
                                <div className="weekly-event-top">
                                  <span className="stamp-badge stamp-Opt">Tutorial</span>
                                  <span className="slip-code">{item.offering.code}</span>
                                </div>
                                <div className="weekly-event-title">
                                  {item.offering.title}
                                </div>
                                <div className="weekly-event-meta">
                                  <span>{item.offering.room ?? 'Ishikawa'}</span>
                                  <span>{item.offering.instructors}</span>
                                </div>
                              </div>
                            );
                          })}
                        </td>
                      );
                    }

                    const lecturesHere = enrolled.filter((item) =>
                      item.offering.meetings.some(
                        (m) => m.day === day && m.period === period
                      )
                    );
                    const hasClash = lecturesHere.length > 1;

                    return (
                      <td
                        key={`${day}-${period}`}
                        className={`weekly-cell ${hasClash ? 'weekly-cell-clash' : ''}`}
                      >
                        {lecturesHere.map((item) => {
                          const effDiv = resolveDivisionForMajor(
                            item.offering,
                            board.major,
                            isJaistHuman
                          );
                          const meeting = item.offering.meetings.find(
                            (m) => m.day === day && m.period === period
                          );
                          return (
                            <div
                              key={`${item.entry.entryId}-${day}-${period}`}
                              className={`weekly-event-card ${
                                hasClash ? 'weekly-event-clash' : ''
                              }`}
                              onMouseEnter={(e) => {
                                const rect = e.currentTarget.getBoundingClientRect();
                                onHoverOffering(item.offering.id, effDiv, {
                                  top: rect.top,
                                  bottom: rect.bottom,
                                  left: rect.left,
                                  right: rect.right,
                                  width: rect.width,
                                  height: rect.height,
                                });
                              }}
                              onMouseLeave={() => onHoverOffering(null, null, null)}
                            >
                              <div className="weekly-event-top">
                                <div className="slip-badges">
                                  <span className={`stamp-badge stamp-${effDiv}`}>
                                    {DIVISION_META[effDiv].shortLabel}
                                  </span>
                                  <span className="slip-code">{item.offering.code}</span>
                                </div>
                                {!item.isContinuationSpan && (
                                  <button
                                    type="button"
                                    className="remove-entry-btn no-print"
                                    onClick={() => onRemoveEntry(item.entry.entryId)}
                                    title={`Remove ${item.offering.code} from schedule`}
                                    aria-label={`Remove ${item.offering.code}`}
                                  >
                                    <X size={12} strokeWidth={2} />
                                  </button>
                                )}
                              </div>

                              <div className="weekly-event-title">
                                {item.offering.title}
                              </div>

                              <div className="weekly-event-meta">
                                <span>
                                  {item.offering.room ?? 'Ishikawa'}
                                  {meeting?.note ? ` · ${meeting.note}` : ''}
                                </span>
                                <span>{item.offering.instructors}</span>
                              </div>

                              {hasClash && (
                                <div className="entry-warning-line entry-warning-danger">
                                  <AlertTriangle size={11} strokeWidth={2} />
                                  <span>Period clash</span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer Notes: Tutorial Rule, Substitute Days & Exam Dates */}
      <div className="weekly-footer-notes">
        <div>
          <strong>Tutorial Hours (Period 3 · 13:30–15:10):</strong> Automatically paired
          with your 1st-period (<span className="code-mono">09:00–10:40</span>) K/I/M
          lecture on that same weekday (per JAIST Guide Section 1.2). Afternoon 4th/5th
          period courses have no tutorial hours.
        </div>

        {calInfo && calInfo.calendar.notes.length > 0 && (
          <div>
            <strong>Calendar Notes:</strong> {calInfo.calendar.notes.join(' ')}
          </div>
        )}

        {includeExams && examEntries.length > 0 && (
          <div className="weekly-exam-list">
            <strong>Examination Schedule:</strong>
            <div className="weekly-exam-chips">
              {examEntries.map(({ item, exam }) => (
                <span key={`${item.entry.entryId}-exam`} className="check-chip">
                  <span className="code-mono">{exam.date}</span>
                  <span>
                    Prd {exam.period} ({exam.time})
                  </span>
                  <strong>{item.offering.code}</strong>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
