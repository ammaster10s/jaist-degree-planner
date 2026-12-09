import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { getRoadmapSlotsForIntake } from './data/jaistCatalog2026';
import { CourseHoverCard, type HoverAnchorRect } from './components/CourseHoverCard';
import { CreditLedgerPane } from './components/CreditLedgerPane';
import { TimetableCatalogPane } from './components/TimetableCatalogPane';
import { TopLedgerBar } from './components/TopLedgerBar';
import type {
  CourseDivision,
  CourseOffering,
  CustomCourseDefinition,
  EnrollmentStatus,
  IntakeCohort,
  MajorArea,
  PlannerBoard,
  ProgramTrack,
} from './types/planner';
import {
  createNewBoard,
  loadBoardsFromDisk,
  loadSavedBoards,
  makeRequiredEntries,
  saveBoardsToDisk,
  saveBoardsToStorage,
} from './utils/boardStorage';
import { evaluateBoard, resolveDivisionForMajor } from './utils/creditEngine';
import { TRACK_RULES } from './utils/divisionMeta';

export const App: React.FC = () => {
  const initialData = useMemo(() => loadSavedBoards(), []);
  const [boards, setBoards] = useState<PlannerBoard[]>(initialData.boards);
  const [activeBoardId, setActiveBoardId] = useState<string>(initialData.activeId);

  const activeBoard = useMemo(
    () => boards.find((b) => b.id === activeBoardId) ?? boards[0],
    [boards, activeBoardId]
  );

  const roadmapSlots = useMemo(
    () => getRoadmapSlotsForIntake(activeBoard.intake),
    [activeBoard.intake]
  );

  // Default to Term 2-2 (Y1-2-2) for Oct 2026 & Apr 2026 since current date is Dec 8, 2026 (Term 2-2 registration!)
  const [activeSlotId, setActiveSlotId] = useState<string>(() => {
    const slots = getRoadmapSlotsForIntake(activeBoard.intake);
    return (
      slots.find((s) => s.slotId === 'Y1-2-2')?.slotId ?? slots[0].slotId
    );
  });

  // Ensure activeSlotId stays valid when switching boards or intakes
  useEffect(() => {
    if (!roadmapSlots.some((s) => s.slotId === activeSlotId)) {
      const preferred =
        roadmapSlots.find((s) => s.slotId === 'Y1-2-2') ?? roadmapSlots[0];
      setActiveSlotId(preferred.slotId);
    }
  }, [roadmapSlots, activeSlotId]);

  const [diskHydrated, setDiskHydrated] = useState(false);
  const [saveState, setSaveState] = useState<'disk' | 'browser' | 'saving'>('browser');

  // Hydrate from local disk file (data/boards.json) on startup so boards survive browser cache clears
  useEffect(() => {
    let cancelled = false;
    loadBoardsFromDisk().then((disk) => {
      if (cancelled) return;
      if (disk) {
        setBoards(disk.boards);
        setActiveBoardId(disk.activeId);
        saveBoardsToStorage(disk.boards, disk.activeId);
        setSaveState('disk');
      }
      setDiskHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    saveBoardsToStorage(boards, activeBoard.id);
    if (!diskHydrated) return;
    setSaveState('saving');
    const timer = window.setTimeout(() => {
      saveBoardsToDisk(boards, activeBoard.id).then((ok) => {
        setSaveState(ok ? 'disk' : 'browser');
      });
    }, 250);
    return () => window.clearTimeout(timer);
  }, [boards, activeBoard.id, diskHydrated]);

  const [hoveredOfferingId, setHoveredOfferingId] = useState<string | null>(null);
  const [hoverAnchorRect, setHoverAnchorRect] = useState<HoverAnchorRect | null>(null);
  const [highlightedDivision, setHighlightedDivision] =
    useState<CourseDivision | null>(null);
  const [isDraggingCatalogCourse, setIsDraggingCatalogCourse] = useState(false);

  // Clear floating hover card cleanly when scrolling
  useEffect(() => {
    if (!hoverAnchorRect) return;
    const clearHover = () => {
      setHoveredOfferingId(null);
      setHoverAnchorRect(null);
      setHighlightedDivision(null);
    };
    window.addEventListener('scroll', clearHover, { passive: true, capture: true });
    return () => window.removeEventListener('scroll', clearHover, { capture: true });
  }, [hoverAnchorRect]);
  const [mobilePane, setMobilePane] = useState<'schedule' | 'slots'>('schedule');
  const [importError, setImportError] = useState<string | null>(null);

  const evaluation = useMemo(() => evaluateBoard(activeBoard), [activeBoard]);

  const mutateActiveBoard = (updater: (prev: PlannerBoard) => PlannerBoard) => {
    setBoards((prev) =>
      prev.map((b) =>
        b.id === activeBoard.id
          ? { ...updater(b), updatedAt: new Date().toISOString() }
          : b
      )
    );
  };

  const handleUpdateBoardConfig = (patch: Partial<PlannerBoard>) => {
    mutateActiveBoard((prev) => {
      let nextEntries = prev.entries;
      // Automatically swap Required Course A (S201 <-> S202 <-> S203) if track changed
      if (patch.track && patch.track !== prev.track) {
        const reqACode = TRACK_RULES[patch.track].reqACode;
        const hadReqA = prev.entries.some((e) =>
          ['S201', 'S202', 'S203'].includes(e.offeringId)
        );
        const filtered = prev.entries.filter(
          (e) => !['S201', 'S202', 'S203'].includes(e.offeringId)
        );
        nextEntries = hadReqA
          ? [
              {
                entryId: `req-${reqACode}`,
                offeringId: reqACode,
                roadmapSlotId: 'Y2-Research',
                status: 'planned',
              },
              ...filtered,
            ]
          : filtered;
      }

      // Update S101/S102 offering term if intake switches between Oct and Apr
      if (patch.intake && patch.intake !== prev.intake) {
        const isOct = patch.intake === 'oct-2026';
        nextEntries = nextEntries.map((e) => {
          if (e.offeringId.startsWith('S101')) {
            return {
              ...e,
              offeringId: isOct ? 'S101-2-1' : 'S101-1-1',
              roadmapSlotId: isOct ? 'Y1-2-1' : 'Y1-1-1',
            };
          }
          if (e.offeringId.startsWith('S102')) {
            return {
              ...e,
              offeringId: isOct ? 'S102-2-1' : 'S102-1-1',
              roadmapSlotId: isOct ? 'Y1-2-1' : 'Y1-1-1',
            };
          }
          return e;
        });
      }

      return {
        ...prev,
        ...patch,
        entries: nextEntries,
      };
    });
  };

  const handleCreateBoard = (params: {
    name: string;
    major: MajorArea;
    track: ProgramTrack;
    intake: IntakeCohort;
    includeRequired: boolean;
  }) => {
    const created = createNewBoard(params);
    setBoards((prev) => [...prev, created]);
    setActiveBoardId(created.id);
    const slots = getRoadmapSlotsForIntake(created.intake);
    setActiveSlotId(
      slots.find((s) => s.slotId === 'Y1-2-2')?.slotId ?? slots[0].slotId
    );
  };

  const handleDuplicateBoard = () => {
    const copyId = `board-${Date.now()}`;
    const copy: PlannerBoard = {
      ...activeBoard,
      id: copyId,
      name: `${activeBoard.name} (Copy)`,
      entries: activeBoard.entries.map((e) => ({
        ...e,
        entryId: `${e.entryId}-copy-${Math.random().toString(36).slice(2, 5)}`,
      })),
      updatedAt: new Date().toISOString(),
    };
    setBoards((prev) => [...prev, copy]);
    setActiveBoardId(copyId);
  };

  const handleResetToRequired = () => {
    mutateActiveBoard((prev) => ({
      ...prev,
      entries: makeRequiredEntries(prev.intake, prev.track),
    }));
  };

  const handleDeleteBoard = () => {
    if (boards.length <= 1) return;
    const remaining = boards.filter((b) => b.id !== activeBoard.id);
    setBoards(remaining);
    setActiveBoardId(remaining[0].id);
  };

  const handleAddOrMoveOffering = (offeringId: string, targetSlotId: string) => {
    mutateActiveBoard((prev) => {
      // If the exact offering is already in this exact slot, keep it idempotent on drop
      if (
        prev.entries.some(
          (e) => e.offeringId === offeringId && e.roadmapSlotId === targetSlotId
        )
      ) {
        return prev;
      }
      const defaultStatus: EnrollmentStatus =
        prev.intake === 'oct-2026' && targetSlotId === 'Y1-2-1'
          ? 'completed'
          : 'planned';

      return {
        ...prev,
        entries: [
          ...prev.entries,
          {
            entryId: `entry-${offeringId}-${Date.now()}`,
            offeringId,
            roadmapSlotId: targetSlotId,
            status: defaultStatus,
          },
        ],
      };
    });
  };

  const handleToggleCourseInSlot = (offering: CourseOffering, slotId: string) => {
    const existing = activeBoard.entries.find(
      (e) => e.offeringId === offering.id && e.roadmapSlotId === slotId
    );
    if (existing) {
      mutateActiveBoard((prev) => ({
        ...prev,
        entries: prev.entries.filter((e) => e.entryId !== existing.entryId),
      }));
    } else {
      handleAddOrMoveOffering(offering.id, slotId);
    }
  };

  const handleCycleEntryStatus = (entryId: string) => {
    const nextOrder: Record<EnrollmentStatus, EnrollmentStatus> = {
      planned: 'in-progress',
      'in-progress': 'completed',
      completed: 'planned',
    };
    mutateActiveBoard((prev) => ({
      ...prev,
      entries: prev.entries.map((e) =>
        e.entryId === entryId ? { ...e, status: nextOrder[e.status] } : e
      ),
    }));
  };

  const handleRemoveEntry = (entryId: string) => {
    mutateActiveBoard((prev) => ({
      ...prev,
      entries: prev.entries.filter((e) => e.entryId !== entryId),
    }));
  };

  const handleSwitchMinorOrIntern = (targetCode: 'S401' | 'S402') => {
    mutateActiveBoard((prev) => {
      const existing = prev.entries.find(
        (e) => e.offeringId === 'S401' || e.offeringId === 'S402'
      );
      const filtered = prev.entries.filter(
        (e) => e.offeringId !== 'S401' && e.offeringId !== 'S402'
      );
      return {
        ...prev,
        entries: [
          ...filtered,
          {
            entryId: `req-${targetCode}`,
            offeringId: targetCode,
            roadmapSlotId: existing?.roadmapSlotId ?? 'Y2-Research',
            status: existing?.status ?? 'planned',
          },
        ],
      };
    });
  };

  const handleAddCustomCourse = (
    course: CustomCourseDefinition,
    targetSlotId: string
  ) => {
    mutateActiveBoard((prev) => ({
      ...prev,
      customCourses: [...prev.customCourses, course],
      entries: [
        ...prev.entries,
        {
          entryId: `entry-${course.id}`,
          offeringId: course.id,
          roadmapSlotId: targetSlotId,
          status: 'planned',
        },
      ],
    }));
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(boards, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jaist-degree-boards-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (file: File) => {
    const reader = new FileReader();
    reader.onerror = () => {
      setImportError(
        `Could not read "${file.name}". Choose a readable .json backup exported from JAIST Credit Ledger.`
      );
    };
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as unknown;
        if (
          Array.isArray(parsed) &&
          parsed.length > 0 &&
          typeof parsed[0] === 'object' &&
          parsed[0] !== null &&
          'id' in parsed[0] &&
          'major' in parsed[0] &&
          'entries' in parsed[0] &&
          Array.isArray((parsed[0] as PlannerBoard).entries)
        ) {
          setBoards(parsed as PlannerBoard[]);
          setActiveBoardId((parsed[0] as PlannerBoard).id);
          setImportError(null);
        } else {
          setImportError(
            `"${file.name}" does not match the JAIST Credit Ledger board format. Export a .json backup from this planner and import that file.`
          );
        }
      } catch {
        setImportError(
          `"${file.name}" contains malformed JSON and could not be parsed. Check the file or select a valid .json board export.`
        );
      }
    };
    reader.readAsText(file);
  };

  const isStarterDemoBoard = activeBoard.id === 'board-oct2026-is-main';

  return (
    <div className="ledger-app">
      <TopLedgerBar
        boards={boards}
        activeBoard={activeBoard}
        roadmapSlots={roadmapSlots}
        activeSlotId={activeSlotId}
        onSelectBoard={setActiveBoardId}
        onUpdateBoardConfig={handleUpdateBoardConfig}
        onCreateBoard={handleCreateBoard}
        onDuplicateBoard={handleDuplicateBoard}
        onResetToRequired={handleResetToRequired}
        onDeleteBoard={handleDeleteBoard}
        onAddCustomCourse={handleAddCustomCourse}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
      />

      {importError && (
        <div className="import-error-banner" role="alert">
          <div className="import-error-text">
            <AlertTriangle size={15} strokeWidth={2} />
            <span>{importError}</span>
          </div>
          <button
            type="button"
            className="ledger-btn ledger-btn-danger"
            onClick={() => setImportError(null)}
          >
            <X size={13} strokeWidth={2} />
            Dismiss
          </button>
        </div>
      )}

      {/* Live Degree Audit Summary Ribbon */}
      <div className="summary-ribbon" role="region" aria-label="Degree completion summary">
        <div className="summary-ribbon-inner">
          <div className="metric-strip">
            <div
              className={`metric-pill ${
                evaluation.degreeSatisfied ? 'metric-pill-ok' : ''
              }`}
            >
              {evaluation.degreeSatisfied ? (
                <CheckCircle2 size={14} strokeWidth={2} />
              ) : (
                <Layers size={14} strokeWidth={1.75} />
              )}
              <span className="metric-pill-label">Counted Total</span>
              <span className="metric-pill-value">
                {evaluation.totalCounted} / {evaluation.totalTarget} cr
              </span>
            </div>

            <div className="metric-pill">
              <span className="metric-pill-label">Earned So Far</span>
              <span className="metric-pill-value">{evaluation.totalEarned} cr</span>
            </div>

            <div
              className={`metric-pill ${
                evaluation.electiveCounted >= evaluation.electiveTarget
                  ? 'metric-pill-ok'
                  : ''
              }`}
            >
              <span className="metric-pill-label">Counted Electives</span>
              <span className="metric-pill-value">
                {evaluation.electiveCounted} / {evaluation.electiveTarget} cr
              </span>
            </div>

            <div
              className={`metric-pill ${
                evaluation.bscSatisfied ? 'metric-pill-ok' : 'metric-pill-warn'
              }`}
            >
              <span className="metric-pill-label">Basic (Bsc ≥ 6)</span>
              <span className="metric-pill-value">
                {evaluation.buckets.Bsc.countedCredits} / 6 cr
              </span>
            </div>

            {evaluation.totalOverflow > 0 && (
              <div className="metric-pill metric-pill-warn">
                <AlertTriangle size={14} strokeWidth={2} />
                <span className="metric-pill-label">Uncounted Cap Overflow</span>
                <span className="metric-pill-value">
                  {evaluation.totalOverflow} cr (Raw: {evaluation.totalRaw} cr)
                </span>
              </div>
            )}

            {evaluation.totalClashPairs > 0 && (
              <div className="metric-pill metric-pill-danger">
                <AlertTriangle size={14} strokeWidth={2} />
                <span className="metric-pill-label">Schedule Clashes</span>
                <span className="metric-pill-value">
                  {evaluation.totalClashPairs} period overlap
                  {evaluation.totalClashPairs > 1 ? 's' : ''}
                </span>
              </div>
            )}

            <div className="metric-pill" title="Auto-saved to data/boards.json on disk and browser localStorage">
              <span className="metric-pill-label">Memory</span>
              <span className="metric-pill-value">
                {saveState === 'disk'
                  ? 'Saved (Disk)'
                  : saveState === 'saving'
                  ? 'Saving...'
                  : 'Browser Local'}
              </span>
            </div>
          </div>

          {isStarterDemoBoard && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.77rem',
                color: 'var(--ink-secondary)',
              }}
            >
              <Sparkles size={13} strokeWidth={1.75} />
              <span>
                Sample starter roadmap loaded — edit freely or reset to Required Only
              </span>
              <button
                type="button"
                className="term-jump-pill"
                onClick={handleResetToRequired}
              >
                Clear Electives
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Workspace Pane Switcher (visible <= 1160px) */}
      <div className="mobile-pane-switcher" role="tablist" aria-label="Workspace pane">
        <button
          type="button"
          role="tab"
          aria-selected={mobilePane === 'schedule'}
          className={`mobile-pane-tab ${
            mobilePane === 'schedule' ? 'mobile-pane-tab-active' : ''
          }`}
          onClick={() => setMobilePane('schedule')}
        >
          Class Schedule
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobilePane === 'slots'}
          className={`mobile-pane-tab ${
            mobilePane === 'slots' ? 'mobile-pane-tab-active' : ''
          }`}
          onClick={() => setMobilePane('slots')}
        >
          <span>Credit Slots</span>
          <span className="code-mono">
            ({evaluation.totalCounted}/{evaluation.totalTarget} cr)
          </span>
        </button>
      </div>

      {/* Main Split Workspace: Left Timetable Catalog | Right Appendix Table 1 & 2 Slots */}
      <main className="workspace-grid">
        <TimetableCatalogPane
          className={mobilePane !== 'schedule' ? 'pane-hidden-mobile' : ''}
          board={activeBoard}
          evaluation={evaluation}
          roadmapSlots={roadmapSlots}
          activeSlotId={activeSlotId}
          hoveredOfferingId={hoveredOfferingId}
          onSelectSlot={setActiveSlotId}
          onHoverOffering={(id, div, rect) => {
            setHoveredOfferingId(id);
            setHighlightedDivision(div);
            setHoverAnchorRect(rect ?? null);
          }}
          onDragStartOffering={(off) => {
            setIsDraggingCatalogCourse(true);
            setHoverAnchorRect(null);
            setHoveredOfferingId(off.id);
            setHighlightedDivision(
              resolveDivisionForMajor(
                off,
                activeBoard.major,
                activeBoard.subTrack === 'jaist-human'
              )
            );
          }}
          onDragEndOffering={() => {
            setIsDraggingCatalogCourse(false);
            setHoveredOfferingId(null);
            setHoverAnchorRect(null);
            setHighlightedDivision(null);
          }}
          onToggleCourseInSlot={handleToggleCourseInSlot}
          onRemoveEntry={handleRemoveEntry}
        />

        <CreditLedgerPane
          className={mobilePane !== 'slots' ? 'pane-hidden-mobile' : ''}
          board={activeBoard}
          evaluation={evaluation}
          roadmapSlots={roadmapSlots}
          highlightedDivision={highlightedDivision}
          isDraggingCatalogCourse={isDraggingCatalogCourse}
          onDropOfferingToLedger={handleAddOrMoveOffering}
          onCycleEntryStatus={handleCycleEntryStatus}
          onRemoveEntry={handleRemoveEntry}
          onJumpToSlot={(slotId) => {
            setActiveSlotId(slotId);
            setMobilePane('schedule');
          }}
          onSwitchMinorOrIntern={handleSwitchMinorOrIntern}
          onHoverOffering={(id, div, rect) => {
            setHoveredOfferingId(id);
            setHighlightedDivision(div);
            setHoverAnchorRect(rect ?? null);
          }}
        />
      </main>

      {!isDraggingCatalogCourse &&
        hoveredOfferingId &&
        hoverAnchorRect &&
        evaluation.catalogMap.get(hoveredOfferingId) && (
          <CourseHoverCard
            offering={evaluation.catalogMap.get(hoveredOfferingId)!}
            anchorRect={hoverAnchorRect}
            activeMajor={activeBoard.major}
            isJaistHuman={activeBoard.subTrack === 'jaist-human'}
          />
        )}
    </div>
  );
};

export default App;
