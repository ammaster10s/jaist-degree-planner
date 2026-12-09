import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarArrowDown,
  CalendarDays,
  CalendarRange,
  Check,
  LayoutGrid,
  List,
  Lock,
  Plus,
  Search,
} from 'lucide-react';
import { JAIST_CATALOG_2026, PERIOD_TIMES } from '../data/jaistCatalog2026';
import type { HoverAnchorRect } from './CourseHoverCard';
import { WeeklyScheduleView } from './WeeklyScheduleView';
import {
  downloadTermIcs,
  generateTermIcs,
  getEnrolledOfferingsForSlot,
} from '../utils/calendarExport';
import type {
  CourseDivision,
  CourseOffering,
  MajorArea,
  PeriodNum,
  PlannerBoard,
  RoadmapTermSlot,
  Weekday,
} from '../types/planner';
import {
  type BoardEvaluation,
  resolveDivisionForMajor,
} from '../utils/creditEngine';
import { DIVISION_META, MAJOR_LABELS } from '../utils/divisionMeta';

interface TimetableCatalogPaneProps {
  className?: string;
  board: PlannerBoard;
  evaluation: BoardEvaluation;
  roadmapSlots: RoadmapTermSlot[];
  activeSlotId: string;
  hoveredOfferingId: string | null;
  onSelectSlot: (slotId: string) => void;
  onHoverOffering: (
    offeringId: string | null,
    div: CourseDivision | null,
    anchorRect?: HoverAnchorRect | null
  ) => void;
  onDragStartOffering: (offering: CourseOffering, sourceSlotId: string) => void;
  onDragEndOffering: () => void;
  onToggleCourseInSlot: (offering: CourseOffering, slotId: string) => void;
  onRemoveEntry: (entryId: string) => void;
}

const WEEKDAYS: Weekday[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const MATRIX_PERIODS: Array<1 | 2 | 'tutorial' | 4 | 5> = [1, 2, 'tutorial', 4, 5];
const FILTER_DIVISIONS: Array<'ALL' | CourseDivision> = [
  'ALL',
  'Bsc',
  'Tech',
  'Intr',
  'GLA',
  'GE',
  'ReqB',
  'ReqA',
];

export const TimetableCatalogPane: React.FC<TimetableCatalogPaneProps> = ({
  className = '',
  board,
  evaluation,
  roadmapSlots,
  activeSlotId,
  hoveredOfferingId,
  onSelectSlot,
  onHoverOffering,
  onDragStartOffering,
  onDragEndOffering,
  onToggleCourseInSlot,
  onRemoveEntry,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [divisionFilter, setDivisionFilter] = useState<'ALL' | CourseDivision>('ALL');
  const [langFilter, setLangFilter] = useState<'ALL' | 'EN' | 'JP'>('ALL');
  const [viewMode, setViewMode] = useState<'matrix' | 'cards' | 'weekly'>('matrix');
  const [dayFilter, setDayFilter] = useState<'ALL' | Weekday>(() =>
    typeof window !== 'undefined' && window.innerWidth <= 768 ? 'Mon' : 'ALL'
  );
  const [showAlternateYears, setShowAlternateYears] = useState(false);
  const [showRestrictedCourses, setShowRestrictedCourses] = useState(false);

  const activeSlot =
    roadmapSlots.find((s) => s.slotId === activeSlotId) ?? roadmapSlots[0];
  const isJaistHuman = board.subTrack === 'jaist-human';

  // Build lookup of already-added entries in activeSlot AND across entire board (by baseCode)
  const enrolledByOfferingInSlot = useMemo(() => {
    const map = new Map<string, string>(); // offeringId -> entryId
    for (const e of board.entries) {
      if (e.roadmapSlotId === activeSlot.slotId) {
        map.set(e.offeringId, e.entryId);
      }
    }
    return map;
  }, [board.entries, activeSlot.slotId]);

  const enrolledByBaseCodeAnywhere = useMemo(() => {
    const map = new Map<string, { slotId: string; code: string; entryId: string }>();
    for (const e of board.entries) {
      const off = evaluation.catalogMap.get(e.offeringId);
      if (off && !map.has(off.baseCode)) {
        map.set(off.baseCode, {
          slotId: e.roadmapSlotId,
          code: off.code,
          entryId: e.entryId,
        });
      }
    }
    return map;
  }, [board.entries, evaluation.catalogMap]);

  // All catalog + custom courses belonging to activeSlot.term (including 2-term spanning courses!)
  const termRestrictedCount = useMemo(() => {
    if (isJaistHuman) return 0;
    return JAIST_CATALOG_2026.filter((c) => {
      if (!c.offeredIn2026 && !showAlternateYears) return false;
      if (!c.jaistHuman?.restrictedToTrack) return false;
      return c.term === activeSlot.term || c.spansTerm === activeSlot.term;
    }).length;
  }, [isJaistHuman, activeSlot.term, showAlternateYears]);

  const allTermOfferings = useMemo(() => {
    const combined: CourseOffering[] = [...JAIST_CATALOG_2026, ...board.customCourses];
    return combined.filter((c) => {
      if (!c.offeredIn2026 && !showAlternateYears) return false;
      if (
        c.jaistHuman?.restrictedToTrack &&
        !isJaistHuman &&
        !showRestrictedCourses &&
        !enrolledByOfferingInSlot.has(c.id)
      ) {
        return false;
      }
      return c.term === activeSlot.term || c.spansTerm === activeSlot.term;
    });
  }, [
    board.customCourses,
    activeSlot.term,
    showAlternateYears,
    isJaistHuman,
    showRestrictedCourses,
    enrolledByOfferingInSlot,
  ]);

  // Division counts in the active term for filter badges
  const divisionCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: allTermOfferings.length };
    for (const c of allTermOfferings) {
      const d = resolveDivisionForMajor(c, board.major, isJaistHuman);
      counts[d] = (counts[d] ?? 0) + 1;
    }
    return counts;
  }, [allTermOfferings, board.major, isJaistHuman]);

  // Filtered offerings
  const filteredOfferings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allTermOfferings.filter((c) => {
      const effDiv = resolveDivisionForMajor(c, board.major, isJaistHuman);
      if (divisionFilter !== 'ALL' && effDiv !== divisionFilter) return false;
      if (langFilter === 'EN' && c.language === 'J') return false;
      if (langFilter === 'JP' && c.language === 'E') return false;
      if (q) {
        const hay = `${c.code} ${c.title} ${c.instructors} ${c.room ?? ''} ${effDiv}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allTermOfferings, board.major, isJaistHuman, divisionFilter, langFilter, searchQuery]);

  const isRegularWeeklyTerm =
    activeSlot.term === '1-1' ||
    activeSlot.term === '1-2' ||
    activeSlot.term === '2-1' ||
    activeSlot.term === '2-2';

  const effectiveView = isRegularWeeklyTerm ? viewMode : 'cards';

  const enrolledInActiveSlotCount = useMemo(
    () =>
      getEnrolledOfferingsForSlot(board, evaluation, roadmapSlots, activeSlot).length,
    [board, evaluation, roadmapSlots, activeSlot]
  );

  const handleQuickExportIcs = () => {
    const { icsContent, filename } = generateTermIcs({
      board,
      evaluation,
      roadmapSlots,
      activeSlot,
      options: {
        includeTutorials: true,
        includeExams: true,
        applySubstituteDays: true,
      },
    });
    downloadTermIcs(icsContent, filename);
  };

  // Hovered offering's meetings so we can highlight paired Mon/Wed or Tue/Thu cells!
  const hoveredMeetings = useMemo(() => {
    if (!hoveredOfferingId) return new Set<string>();
    const off = evaluation.catalogMap.get(hoveredOfferingId);
    if (!off) return new Set<string>();
    return new Set(off.meetings.map((m) => `${m.day}::${m.period}`));
  }, [hoveredOfferingId, evaluation.catalogMap]);

  // Active slot load summary
  const activeLoad = evaluation.termLoads[activeSlot.slotId];

  const renderCourseSlip = (offering: CourseOffering, compactMatrix = false) => {
    const effDiv = resolveDivisionForMajor(offering, board.major, isJaistHuman);
    const entryIdInThisSlot = enrolledByOfferingInSlot.get(offering.id);
    const evEntry = entryIdInThisSlot
      ? evaluation.evaluatedEntries.get(entryIdInThisSlot)
      : undefined;
    const elsewhere = !entryIdInThisSlot
      ? enrolledByBaseCodeAnywhere.get(offering.baseCode)
      : undefined;

    const isPairedHover = hoveredOfferingId === offering.id;
    const hasClash = Boolean(evEntry && evEntry.clashesWith.length > 0);
    const isCompleted = evEntry?.entry.status === 'completed';
    const isLockedRestricted = Boolean(
      offering.jaistHuman?.restrictedToTrack && !isJaistHuman
    );

    const slipClasses = [
      'course-slip',
      isLockedRestricted ? 'course-slip-locked' : '',
      isPairedHover ? 'course-slip-paired-hover' : '',
      entryIdInThisSlot ? 'course-slip-enrolled' : '',
      isCompleted ? 'course-slip-completed' : '',
      hasClash ? 'course-slip-clash' : '',
    ]
      .filter(Boolean)
      .join(' ');

    const targetSlotForAdd =
      offering.spansTerm === activeSlot.term
        ? roadmapSlots.find(
            (s) => s.yearNum === activeSlot.yearNum && s.term === offering.term
          )?.slotId ?? activeSlot.slotId
        : activeSlot.slotId;

    return (
      <div
        key={`${offering.id}-${compactMatrix ? 'm' : 'c'}`}
        className={slipClasses}
        draggable={!isLockedRestricted}
        onDragStart={(e) => {
          if (isLockedRestricted) {
            e.preventDefault();
            return;
          }
          e.dataTransfer.setData(
            'application/x-jaist-offering',
            JSON.stringify({
              offeringId: offering.id,
              slotId: targetSlotForAdd,
            })
          );
          e.dataTransfer.effectAllowed = 'copyMove';
          onDragStartOffering(offering, targetSlotForAdd);
        }}
        onDragEnd={onDragEndOffering}
        onMouseEnter={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          onHoverOffering(offering.id, isLockedRestricted ? null : effDiv, {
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
        <div className="slip-top-row">
          <div className="slip-badges">
            {isLockedRestricted ? (
              <span
                className="stamp-badge stamp-Opt"
                title="Restricted to JAIST×Human course students — general students cannot enroll"
              >
                ×Human
              </span>
            ) : (
              <span className={`stamp-badge stamp-${effDiv}`}>
                {DIVISION_META[effDiv].shortLabel}
              </span>
            )}
            <span className="slip-code">{offering.code}</span>
            <span className="lang-tag">
              {offering.language === 'EJ' ? 'E/J' : offering.language}·{offering.credits}cr
            </span>
            {compactMatrix && offering.room && (
              <span
                style={{
                  fontSize: '0.72rem',
                  color: 'var(--ink-muted)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {offering.room.replace(' Lecture Hall', ' Hall').replace(' Room', '')}
              </span>
            )}
          </div>

          {isLockedRestricted && !entryIdInThisSlot ? (
            <span
              className="slip-lock-indicator"
              title="JAIST×Human course students only — cannot enroll as general student"
              aria-label={`${offering.code} restricted to JAIST×Human students`}
            >
              <Lock size={12} strokeWidth={2} />
            </span>
          ) : (
            <button
              type="button"
              className={`slip-action-btn ${entryIdInThisSlot ? 'slip-action-btn-active' : ''}`}
              onClick={() => onToggleCourseInSlot(offering, targetSlotForAdd)}
              title={
                entryIdInThisSlot
                  ? `Remove ${offering.code} from ${activeSlot.monthBadge}`
                  : elsewhere
                  ? `Already on board in ${elsewhere.slotId} as ${elsewhere.code} — click to add/move`
                  : `Add ${offering.code} (${DIVISION_META[effDiv].shortLabel}) to ${activeSlot.monthBadge}`
              }
              aria-label={
                entryIdInThisSlot ? `Remove ${offering.code}` : `Add ${offering.code}`
              }
            >
              {entryIdInThisSlot ? (
                <Check size={13} strokeWidth={2.2} />
              ) : (
                <Plus size={13} strokeWidth={2} />
              )}
            </button>
          )}
        </div>

        <div className="slip-title">{offering.title}</div>

        {(!compactMatrix || elsewhere || hasClash) && (
          <div className="slip-meta">
            <span>
              {!compactMatrix && offering.instructors
                ? `${offering.instructors} · `
                : ''}
              {offering.room ?? 'Ishikawa'}
              {offering.intensiveDates ? ` · ${offering.intensiveDates}` : ''}
              {!offering.offeredIn2026 ? ' · Alt. Year' : ''}
            </span>
            {elsewhere && (
              <span style={{ color: 'var(--div-bsc-ink)', fontWeight: 600 }}>
                In {elsewhere.slotId.replace('Y', 'Yr')}
              </span>
            )}
            {hasClash && (
              <span
                style={{
                  color: 'var(--state-danger-ink)',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '2px',
                }}
              >
                <AlertTriangle size={11} strokeWidth={2} />
                Clash
              </span>
            )}
          </div>
        )}
      </div>
    );
  };

  // Courses in regular term without weekly Mon-Fri period meetings (e.g. alternate year placeholders)
  const unscheduledInTerm = useMemo(
    () => filteredOfferings.filter((c) => c.meetings.length === 0),
    [filteredOfferings]
  );

  return (
    <section
      className={`pane-sheet ${className}`.trim()}
      aria-label="Term and monthly timetable catalog"
    >
      <div className="pane-header">
        <div>
          <h2 className="pane-heading">
            Term &amp; Monthly Class Schedule — Stamp-Badged for{' '}
            {MAJOR_LABELS[board.major as MajorArea].full}
          </h2>
          <p className="pane-subtext">
            Every course below displays its{' '}
            <strong>{board.major} Master&apos;s division stamp</strong>. Drag any course
            into the credit slots on the right, or click <strong>+</strong> to slot it.
          </p>
        </div>
      </div>

      {/* Chronological 2-Year Intake Term Strip */}
      <nav className="roadmap-strip" aria-label="Academic terms by month">
        {roadmapSlots.map((slot) => {
          const load = evaluation.termLoads[slot.slotId];
          const isActive = slot.slotId === activeSlot.slotId;
          const hasClash = (load?.clashCount ?? 0) > 0;
          const isOver10 = Boolean(load?.exceedsRecommended10);
          const chipClass = [
            'term-credit-chip',
            hasClash ? 'term-credit-chip-clash' : isOver10 ? 'term-credit-chip-over' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <button
              key={slot.slotId}
              type="button"
              className={`term-tab ${isActive ? 'term-tab-active' : ''}`}
              onClick={() => onSelectSlot(slot.slotId)}
            >
              <div className="term-tab-top">
                <span>
                  Yr{slot.yearNum} · {slot.term}
                </span>
                <span className={chipClass}>
                  {hasClash ? 'Clash' : `${load?.rawCredits ?? 0}cr`}
                </span>
              </div>
              <span className="term-tab-months">{slot.monthBadge}</span>
            </button>
          );
        })}
      </nav>

      {/* Search, Language, View Mode & Division Filter Toolbar */}
      <div className="catalog-toolbar">
        <div className="toolbar-row">
          <div className="search-box">
            <Search size={14} strokeWidth={1.75} />
            <input
              type="search"
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by code (I239E), title, or room..."
              aria-label="Search courses in selected term"
            />
          </div>

          <div className="segmented-group" role="group" aria-label="Language filter">
            <button
              type="button"
              className={`seg-btn ${langFilter === 'ALL' ? 'seg-btn-active' : ''}`}
              onClick={() => setLangFilter('ALL')}
            >
              All Lang
            </button>
            <button
              type="button"
              className={`seg-btn ${langFilter === 'EN' ? 'seg-btn-active' : ''}`}
              onClick={() => setLangFilter('EN')}
            >
              English (E / EJ)
            </button>
            <button
              type="button"
              className={`seg-btn ${langFilter === 'JP' ? 'seg-btn-active' : ''}`}
              onClick={() => setLangFilter('JP')}
            >
              Japanese (J)
            </button>
          </div>

          {isRegularWeeklyTerm && (
            <div className="segmented-group" role="group" aria-label="Schedule layout">
              <button
                type="button"
                className={`seg-btn ${viewMode === 'matrix' ? 'seg-btn-active' : ''}`}
                onClick={() => setViewMode('matrix')}
              >
                <LayoutGrid size={13} strokeWidth={1.75} />
                Timetable
              </button>
              <button
                type="button"
                className={`seg-btn ${viewMode === 'cards' ? 'seg-btn-active' : ''}`}
                onClick={() => setViewMode('cards')}
              >
                <List size={13} strokeWidth={1.75} />
                List ({filteredOfferings.length})
              </button>
              <button
                type="button"
                className={`seg-btn ${viewMode === 'weekly' ? 'seg-btn-active' : ''}`}
                onClick={() => setViewMode('weekly')}
                title="View your personal weekly schedule with Period 3 Tutorial Hours and export to .ics calendar"
              >
                <CalendarRange size={13} strokeWidth={1.75} />
                My Weekly ({enrolledInActiveSlotCount})
              </button>
            </div>
          )}
        </div>

        <div className="toolbar-row">
          <div className="division-filter-bar" role="group" aria-label="Filter by division">
            {FILTER_DIVISIONS.map((divKey) => {
              const count = divisionCounts[divKey] ?? 0;
              if (divKey !== 'ALL' && count === 0) return null;
              const active = divisionFilter === divKey;
              return (
                <button
                  key={divKey}
                  type="button"
                  className={`div-filter-chip ${active ? 'div-filter-chip-active' : ''}`}
                  onClick={() => setDivisionFilter(divKey)}
                >
                  {divKey !== 'ALL' && (
                    <span className={`stamp-badge stamp-${divKey}`}>
                      {DIVISION_META[divKey].shortLabel}
                    </span>
                  )}
                  <span>{divKey === 'ALL' ? 'All Types' : ''}</span>
                  <span className="code-mono">({count})</span>
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
            {isRegularWeeklyTerm && effectiveView === 'matrix' && (
              <div className="segmented-group" role="group" aria-label="Filter weekday">
                <button
                  type="button"
                  className={`seg-btn ${dayFilter === 'ALL' ? 'seg-btn-active' : ''}`}
                  onClick={() => setDayFilter('ALL')}
                >
                  Mon–Fri
                </button>
                {WEEKDAYS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    className={`seg-btn ${dayFilter === d ? 'seg-btn-active' : ''}`}
                    onClick={() => setDayFilter(d)}
                  >
                    {d}
                  </button>
                ))}
              </div>
            )}

            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.75rem',
                color: 'var(--ink-secondary)',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              <input
                type="checkbox"
                checked={showAlternateYears}
                onChange={(e) => setShowAlternateYears(e.target.checked)}
              />
              Alt. yr (*)
            </label>

            {!isJaistHuman && termRestrictedCount > 0 && (
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.75rem',
                  color: 'var(--ink-secondary)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
                title="Show practice courses restricted exclusively to JAIST×Human students (cannot enroll as general student)"
              >
                <input
                  type="checkbox"
                  checked={showRestrictedCourses}
                  onChange={(e) => setShowRestrictedCourses(e.target.checked)}
                />
                Show ×Human-only ({termRestrictedCount})
              </label>
            )}
          </div>
        </div>
      </div>
      <div className="timetable-meta-bar">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          <CalendarDays size={14} strokeWidth={1.75} />
          <strong>
            Term {activeSlot.term} ({activeSlot.academicYearLabel})
          </strong>
          <span>· {activeSlot.calendarLabel}</span>
          {activeSlot.examDates && <span>· Exams: {activeSlot.examDates}</span>}
          {activeSlot.registrationWindow && (
            <span>· Gakumu Reg: {activeSlot.registrationWindow}</span>
          )}
        </span>

        {isRegularWeeklyTerm && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span
              className="code-mono"
              style={{
                fontWeight: 700,
                color: activeLoad?.exceedsRecommended10
                  ? 'var(--state-warn-ink)'
                  : 'var(--ink-primary)',
              }}
            >
              Term Elective Load: {activeLoad?.regCapTargetCredits ?? 0} / 10 cr rec.
              {activeLoad?.exceedsRecommended10 ? ' (Above 10 cr guideline)' : ''}
            </span>
            {enrolledInActiveSlotCount > 0 && effectiveView !== 'weekly' && (
              <button
                type="button"
                className="term-jump-pill"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                onClick={handleQuickExportIcs}
                title="Download .ics calendar for your enrolled courses in this term (includes Period 3 Tutorial Hours, Exam dates & JAIST substitute days)"
              >
                <CalendarArrowDown size={12} strokeWidth={1.9} />
                Export .ics
              </button>
            )}
          </div>
        )}
      </div>

      {/* Personal Weekly Calendar, Official Mon-Fri Matrix, Single-Day Stack, OR Card List */}
      <div className="pane-scroll-body">
        {effectiveView === 'weekly' ? (
          <WeeklyScheduleView
            board={board}
            evaluation={evaluation}
            roadmapSlots={roadmapSlots}
            activeSlot={activeSlot}
            onRemoveEntry={onRemoveEntry}
            onHoverOffering={onHoverOffering}
            onSwitchToTimetable={() => setViewMode('matrix')}
          />
        ) : effectiveView === 'matrix' && dayFilter !== 'ALL' ? (
          <div className="single-day-period-stack">
            {([1, 2, 'tutorial', 4, 5] as const).map((p) => {
              if (p === 'tutorial') {
                return (
                  <div key="tutorial" className="period-stack-tutorial">
                    <span className="code-mono">Period 3 · 13:30 – 15:10</span>
                    <span>Tutorial Hours for 1st Period Lectures</span>
                  </div>
                );
              }
              const periodOfferings = filteredOfferings.filter((off) =>
                off.meetings.some((m) => m.day === dayFilter && m.period === p)
              );
              if (periodOfferings.length === 0) return null;
              return (
                <div key={p} className="period-stack-group">
                  <div className="period-stack-header">
                    <strong>
                      {dayFilter}. Period {p}
                    </strong>
                    <span className="code-mono">{PERIOD_TIMES[p].time}</span>
                  </div>
                  <div className="period-stack-cards">
                    {periodOfferings.map((off) => renderCourseSlip(off, true))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : effectiveView === 'matrix' ? (
          <>
            <table className="timetable-matrix">
              <thead>
                <tr>
                  <th className="day-col">Day</th>
                  {MATRIX_PERIODS.map((p) =>
                    p === 'tutorial' ? (
                      <th key="tutorial" className="tutorial-col">
                        3
                        <span className="period-time-sub">13:30–15:10</span>
                      </th>
                    ) : (
                      <th
                        key={p}
                        className={
                          p === 1 || p === 2
                            ? 'period-morning-col'
                            : 'period-afternoon-col'
                        }
                      >
                        Period {p}
                        <span className="period-time-sub">{PERIOD_TIMES[p].time}</span>
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {WEEKDAYS.map((day, dayIdx) => (
                  <tr key={day}>
                    <td className="day-label-cell">{day}.</td>
                    {MATRIX_PERIODS.map((p) => {
                      if (p === 'tutorial') {
                        if (dayIdx === 0) {
                          return (
                            <td
                              key="tutorial-merged"
                              rowSpan={WEEKDAYS.length}
                              className="tutorial-band-cell"
                            >
                              <div className="tutorial-vertical-text">
                                Tutorial Hours (13:30 – 15:10) · For 1st Period Lectures
                              </div>
                            </td>
                          );
                        }
                        return null;
                      }

                      const periodNum = p as PeriodNum;
                      const cellOfferings = filteredOfferings.filter((off) =>
                        off.meetings.some(
                          (m) => m.day === day && m.period === periodNum
                        )
                      );

                      const isHoveredPairCell = hoveredMeetings.has(
                        `${day}::${periodNum}`
                      );
                      const enrolledCountInCell = cellOfferings.filter((off) =>
                        enrolledByOfferingInSlot.has(off.id)
                      ).length;
                      const isSparseCell =
                        periodNum >= 4 || cellOfferings.length <= 2;

                      const cellClasses = [
                        'matrix-slot-cell',
                        isSparseCell ? 'matrix-slot-cell-sparse' : '',
                        isHoveredPairCell ? 'matrix-slot-cell-highlight' : '',
                        enrolledCountInCell > 1 ? 'matrix-slot-cell-clash' : '',
                      ]
                        .filter(Boolean)
                        .join(' ');

                      return (
                        <td key={`${day}-${periodNum}`} className={cellClasses}>
                          <div className="cell-course-stack">
                            {cellOfferings.map((off) => renderCourseSlip(off, true))}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>

            {unscheduledInTerm.length > 0 && (
              <div style={{ borderTop: '1px solid var(--rule-hairline)' }}>
                <div className="timetable-meta-bar">
                  <strong>
                    Unscheduled / Alternate-Year / Custom Courses in Term{' '}
                    {activeSlot.term}
                  </strong>
                </div>
                <div className="catalog-list-container">
                  {unscheduledInTerm.map((off) => renderCourseSlip(off, false))}
                </div>
              </div>
            )}
          </>
        ) : filteredOfferings.length === 0 ? (
          <div className="empty-ledger-state">
            No courses match the active filters in <strong>Term {activeSlot.term}</strong>
            . Try switching the language or division filter above, or add a
            custom/exchange course from the top bar.
          </div>
        ) : (
          <div className="catalog-list-container">
            {filteredOfferings.map((off) => renderCourseSlip(off, false))}
          </div>
        )}
      </div>
    </section>
  );
};
