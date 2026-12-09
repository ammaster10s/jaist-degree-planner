import React, { useRef, useState } from 'react';
import {
  Copy,
  Download,
  FilePlus2,
  FolderPlus,
  Pencil,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type {
  CourseDivision,
  CustomCourseDefinition,
  IntakeCohort,
  MajorArea,
  PlannerBoard,
  ProgramTrack,
  RoadmapTermSlot,
  SpecialSubTrack,
} from '../types/planner';
import { MAJOR_LABELS } from '../utils/divisionMeta';

interface TopLedgerBarProps {
  boards: PlannerBoard[];
  activeBoard: PlannerBoard;
  roadmapSlots: RoadmapTermSlot[];
  activeSlotId: string;
  onSelectBoard: (boardId: string) => void;
  onUpdateBoardConfig: (patch: Partial<PlannerBoard>) => void;
  onCreateBoard: (params: {
    name: string;
    major: MajorArea;
    track: ProgramTrack;
    intake: IntakeCohort;
    includeRequired: boolean;
  }) => void;
  onDuplicateBoard: () => void;
  onResetToRequired: () => void;
  onDeleteBoard: () => void;
  onAddCustomCourse: (course: CustomCourseDefinition, targetSlotId: string) => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
}

export const TopLedgerBar: React.FC<TopLedgerBarProps> = ({
  boards,
  activeBoard,
  roadmapSlots,
  activeSlotId,
  onSelectBoard,
  onUpdateBoardConfig,
  onCreateBoard,
  onDuplicateBoard,
  onResetToRequired,
  onDeleteBoard,
  onAddCustomCourse,
  onExportJson,
  onImportJson,
}) => {
  const [openDrawer, setOpenDrawer] = useState<'none' | 'new-board' | 'rename' | 'custom-course'>(
    'none'
  );
  const [mobileControlsOpen, setMobileControlsOpen] = useState(false);

  // New board form state
  const [newBoardName, setNewBoardName] = useState('');
  const [newMajor, setNewMajor] = useState<MajorArea>(activeBoard.major);
  const [newTrack, setNewTrack] = useState<ProgramTrack>(activeBoard.track);
  const [newIntake, setNewIntake] = useState<IntakeCohort>(activeBoard.intake);
  const [includeReq, setIncludeReq] = useState(true);

  // Rename form state
  const [renameText, setRenameText] = useState(activeBoard.name);

  // Custom / Exchange / GE course form state
  const [customCode, setCustomCode] = useState('GE101');
  const [customTitle, setCustomTitle] = useState('');
  const [customCredits, setCustomCredits] = useState<number>(2);
  const [customDiv, setCustomDiv] = useState<CourseDivision>('GE');
  const [customSlotId, setCustomSlotId] = useState<string>(activeSlotId);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleOpenNewBoard = () => {
    setNewMajor(activeBoard.major);
    setNewTrack(activeBoard.track);
    setNewIntake(activeBoard.intake);
    setNewBoardName(`Plan ${boards.length + 1} · ${activeBoard.major}`);
    setOpenDrawer(openDrawer === 'new-board' ? 'none' : 'new-board');
  };

  const handleOpenRename = () => {
    setRenameText(activeBoard.name);
    setOpenDrawer(openDrawer === 'rename' ? 'none' : 'rename');
  };

  const handleOpenCustom = () => {
    setCustomSlotId(activeSlotId);
    setOpenDrawer(openDrawer === 'custom-course' ? 'none' : 'custom-course');
  };

  const submitNewBoard = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateBoard({
      name: newBoardName,
      major: newMajor,
      track: newTrack,
      intake: newIntake,
      includeRequired: includeReq,
    });
    setOpenDrawer('none');
  };

  const submitRename = (e: React.FormEvent) => {
    e.preventDefault();
    if (renameText.trim()) {
      onUpdateBoardConfig({ name: renameText.trim() });
    }
    setOpenDrawer('none');
  };

  const submitCustomCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim() || !customCode.trim()) return;
    const cleanCode = customCode.trim().toUpperCase();
    const targetSlot =
      roadmapSlots.find((s) => s.slotId === customSlotId) ?? roadmapSlots[0];
    const id = `custom-${cleanCode}-${Date.now()}`;
    const customCourse: CustomCourseDefinition = {
      id,
      code: cleanCode,
      baseCode: cleanCode,
      title: customTitle.trim(),
      credits: customCredits,
      language: 'EJ',
      term: targetSlot.term,
      school: 'Custom',
      masterDiv: {
        IS: customDiv,
        KS: customDiv,
        MS: customDiv,
      },
      instructors: 'Transfer / Partner / GE',
      room: 'Custom Entry',
      meetings: [],
      offeredIn2026: true,
      notes: 'User-added transfer, partner-university, or Global Education course.',
      isCustom: true,
    };
    onAddCustomCourse(customCourse, targetSlot.slotId);
    setCustomTitle('');
    setOpenDrawer('none');
  };

  return (
    <>
      <header className="sumi-topbar">
        <div className="brand-cluster">
          <img
            src="./favicon.svg"
            alt=""
            aria-hidden="true"
            className="brand-app-icon"
            width={32}
            height={32}
          />
          <div>
            <h1 className="app-title">JAIST Credit Ledger</h1>
            <p className="app-subtitle">2026–2027 Ishikawa Curriculum</p>
          </div>
        </div>

        <div className="topbar-controls">
          <div className="dark-field">
            <label htmlFor="board-select">Board</label>
            <select
              id="board-select"
              className="dark-select"
              value={activeBoard.id}
              onChange={(e) => onSelectBoard(e.target.value)}
            >
              {boards.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="topbar-btn topbar-btn-primary"
            onClick={handleOpenNewBoard}
            title="Create a new planning board"
          >
            <FolderPlus size={13} strokeWidth={1.75} />
            New Board
          </button>

          <button
            type="button"
            className="topbar-btn mobile-settings-toggle"
            onClick={() => setMobileControlsOpen((v) => !v)}
            aria-expanded={mobileControlsOpen}
          >
            <SlidersHorizontal size={13} strokeWidth={1.75} />
            Settings
          </button>

          <div
            className={`topbar-secondary-controls ${
              mobileControlsOpen ? 'topbar-secondary-controls-open' : ''
            }`}
          >
            <button
              type="button"
              className="topbar-btn"
              onClick={handleOpenRename}
              title="Rename, duplicate, or reset active board"
            >
              <Pencil size={13} strokeWidth={1.75} />
              Options
            </button>

            <div className="dark-field">
              <label htmlFor="major-select">Major</label>
              <select
                id="major-select"
                className="dark-select"
                value={activeBoard.major}
                onChange={(e) =>
                  onUpdateBoardConfig({ major: e.target.value as MajorArea })
                }
                title={MAJOR_LABELS[activeBoard.major].full}
              >
                {(Object.keys(MAJOR_LABELS) as MajorArea[]).map((m) => (
                  <option key={m} value={m}>
                    {m} · {MAJOR_LABELS[m].short === 'IS' ? 'Info Sci' : m === 'KS' ? 'Know Sci' : 'Mat Sci'}
                  </option>
                ))}
              </select>
            </div>

            <div className="dark-field">
              <label htmlFor="track-select">Track</label>
              <select
                id="track-select"
                className="dark-select"
                value={activeBoard.track}
                onChange={(e) =>
                  onUpdateBoardConfig({ track: e.target.value as ProgramTrack })
                }
              >
                <option value="master-thesis">Thesis (32+)</option>
                <option value="research-project">Report (32+)</option>
                <option value="doctoral-survey">5D Survey (34+)</option>
              </select>
            </div>

            <div className="dark-field">
              <label htmlFor="intake-select">Intake</label>
              <select
                id="intake-select"
                className="dark-select"
                value={activeBoard.intake}
                onChange={(e) =>
                  onUpdateBoardConfig({ intake: e.target.value as IntakeCohort })
                }
              >
                <option value="oct-2026">Oct &apos;26</option>
                <option value="apr-2026">Apr &apos;26</option>
                <option value="apr-2027">Apr &apos;27</option>
              </select>
            </div>

            <div className="dark-field">
              <label htmlFor="subtrack-select">Program</label>
              <select
                id="subtrack-select"
                className="dark-select"
                value={activeBoard.subTrack}
                onChange={(e) =>
                  onUpdateBoardConfig({ subTrack: e.target.value as SpecialSubTrack })
                }
              >
                <option value="none">Standard</option>
                <option value="5d">5D Track</option>
                <option value="jaist-human">JAIST×Human</option>
              </select>
            </div>

            <button
              type="button"
              className="topbar-btn"
              onClick={handleOpenCustom}
              title="Add transfer, partner-institute, or Global Education course"
            >
              <FilePlus2 size={13} strokeWidth={1.75} />
              + Custom
            </button>

            <button
              type="button"
              className="topbar-btn"
              onClick={onExportJson}
              title="Export all boards as JSON backup"
            >
              <Download size={13} strokeWidth={1.75} />
              Export
            </button>

            <button
              type="button"
              className="topbar-btn"
              onClick={() => fileInputRef.current?.click()}
              title="Import boards from JSON backup"
            >
              <Upload size={13} strokeWidth={1.75} />
              Import
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                onImportJson(file);
                e.target.value = '';
              }
            }}
          />
        </div>
      </header>

      {openDrawer === 'new-board' && (
        <section className="inline-drawer" aria-label="Create new planning board">
          <form className="drawer-inner" onSubmit={submitNewBoard}>
            <div className="drawer-form-group">
              <div className="field-stack">
                <label htmlFor="new-board-name">Board Name</label>
                <input
                  id="new-board-name"
                  className="ledger-input"
                  value={newBoardName}
                  onChange={(e) => setNewBoardName(e.target.value)}
                  placeholder="e.g. Plan B · AI & Systems"
                  required
                />
              </div>
              <div className="field-stack">
                <label htmlFor="new-board-major">Degree Major</label>
                <select
                  id="new-board-major"
                  className="ledger-select"
                  value={newMajor}
                  onChange={(e) => setNewMajor(e.target.value as MajorArea)}
                >
                  <option value="IS">Information Science (IS)</option>
                  <option value="KS">Knowledge Science (KS)</option>
                  <option value="MS">Materials Science (MS)</option>
                </select>
              </div>
              <div className="field-stack">
                <label htmlFor="new-board-track">Research Project Type</label>
                <select
                  id="new-board-track"
                  className="ledger-select"
                  value={newTrack}
                  onChange={(e) => setNewTrack(e.target.value as ProgramTrack)}
                >
                  <option value="master-thesis">Master&apos;s Thesis (S201 · 32+ cr)</option>
                  <option value="research-project">Research Project (S202 · 32+ cr)</option>
                  <option value="doctoral-survey">5D Doctoral Survey (S203 · 34+ cr)</option>
                </select>
              </div>
              <div className="field-stack">
                <label htmlFor="new-board-intake">Enrollment Intake</label>
                <select
                  id="new-board-intake"
                  className="ledger-select"
                  value={newIntake}
                  onChange={(e) => setNewIntake(e.target.value as IntakeCohort)}
                >
                  <option value="oct-2026">October 2026</option>
                  <option value="apr-2026">April 2026</option>
                  <option value="apr-2027">April 2027</option>
                </select>
              </div>
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  paddingBottom: '0.45rem',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={includeReq}
                  onChange={(e) => setIncludeReq(e.target.checked)}
                />
                Pre-fill Required A &amp; B (S201/S101/S102/S401)
              </label>
            </div>

            <div className="drawer-form-group">
              <button type="submit" className="ledger-btn ledger-btn-vermilion">
                Create Board
              </button>
              <button
                type="button"
                className="ledger-btn"
                onClick={() => setOpenDrawer('none')}
              >
                <X size={14} strokeWidth={1.75} />
                Close
              </button>
            </div>
          </form>
        </section>
      )}

      {openDrawer === 'rename' && (
        <section className="inline-drawer" aria-label="Manage current board">
          <form className="drawer-inner" onSubmit={submitRename}>
            <div className="drawer-form-group">
              <div className="field-stack">
                <label htmlFor="rename-board-input">Rename Active Board</label>
                <input
                  id="rename-board-input"
                  className="ledger-input"
                  value={renameText}
                  onChange={(e) => setRenameText(e.target.value)}
                  style={{ minWidth: '260px' }}
                />
              </div>
              <button type="submit" className="ledger-btn ledger-btn-vermilion">
                Save Name
              </button>
              <button
                type="button"
                className="ledger-btn"
                onClick={() => {
                  onDuplicateBoard();
                  setOpenDrawer('none');
                }}
              >
                <Copy size={14} strokeWidth={1.75} />
                Duplicate Board
              </button>
              <button
                type="button"
                className="ledger-btn"
                onClick={() => {
                  onResetToRequired();
                  setOpenDrawer('none');
                }}
              >
                <RotateCcw size={14} strokeWidth={1.75} />
                Reset to Required Only
              </button>
              <button
                type="button"
                className="ledger-btn ledger-btn-danger"
                disabled={boards.length <= 1}
                onClick={() => {
                  onDeleteBoard();
                  setOpenDrawer('none');
                }}
                title={
                  boards.length <= 1
                    ? 'At least one planning board must remain'
                    : 'Delete active board'
                }
              >
                <Trash2 size={14} strokeWidth={1.75} />
                Delete Board
              </button>
            </div>

            <button
              type="button"
              className="ledger-btn"
              onClick={() => setOpenDrawer('none')}
            >
              <X size={14} strokeWidth={1.75} />
              Close
            </button>
          </form>
        </section>
      )}

      {openDrawer === 'custom-course' && (
        <section className="inline-drawer" aria-label="Add custom or transfer course">
          <form className="drawer-inner" onSubmit={submitCustomCourse}>
            <div className="drawer-form-group">
              <div className="field-stack">
                <label htmlFor="custom-code">Course Code</label>
                <input
                  id="custom-code"
                  className="ledger-input code-mono"
                  value={customCode}
                  onChange={(e) => setCustomCode(e.target.value)}
                  style={{ width: '105px' }}
                  placeholder="GE101"
                  required
                />
              </div>
              <div className="field-stack">
                <label htmlFor="custom-title">
                  Course Title (GE / Transfer / Partner Exchange)
                </label>
                <input
                  id="custom-title"
                  className="ledger-input"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  style={{ minWidth: '250px' }}
                  placeholder="e.g. Global Communication English / Kanazawa Univ. Exchange"
                  required
                />
              </div>
              <div className="field-stack">
                <label htmlFor="custom-div">Division Type</label>
                <select
                  id="custom-div"
                  className="ledger-select"
                  value={customDiv}
                  onChange={(e) => setCustomDiv(e.target.value as CourseDivision)}
                >
                  <option value="GE">GE · Global Education (≤2 cr)</option>
                  <option value="GLA">GLA · Global Liberal Arts (≤4 cr)</option>
                  <option value="Intr">Intr · Introductory (≤4 cr)</option>
                  <option value="Bsc">Bsc · Basic (6+ cr)</option>
                  <option value="Tech">Tech · Technical (No max)</option>
                  <option value="Opt">Opt · Optional (0 counted)</option>
                </select>
              </div>
              <div className="field-stack">
                <label htmlFor="custom-credits">Credits</label>
                <select
                  id="custom-credits"
                  className="ledger-select"
                  value={customCredits}
                  onChange={(e) => setCustomCredits(Number(e.target.value))}
                >
                  <option value={1}>1 credit</option>
                  <option value={2}>2 credits</option>
                  <option value={4}>4 credits</option>
                </select>
              </div>
              <div className="field-stack">
                <label htmlFor="custom-slot">Assign to Term</label>
                <select
                  id="custom-slot"
                  className="ledger-select"
                  value={customSlotId}
                  onChange={(e) => setCustomSlotId(e.target.value)}
                >
                  {roadmapSlots.map((s) => (
                    <option key={s.slotId} value={s.slotId}>
                      Yr {s.yearNum} · {s.term} ({s.monthBadge})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="drawer-form-group">
              <button type="submit" className="ledger-btn ledger-btn-vermilion">
                Add to Board
              </button>
              <button
                type="button"
                className="ledger-btn"
                onClick={() => setOpenDrawer('none')}
              >
                <X size={14} strokeWidth={1.75} />
                Close
              </button>
            </div>
          </form>
        </section>
      )}
    </>
  );
};
