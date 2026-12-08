import type { IntakeCohort, MajorArea, PlannerBoard, ProgramTrack } from '../types/planner';
import { TRACK_RULES } from './divisionMeta';

const STORAGE_KEY = 'jaist-degree-planner-boards-v1';
const ACTIVE_BOARD_KEY = 'jaist-degree-planner-active-id-v1';

export function makeRequiredEntries(
  intake: IntakeCohort,
  track: ProgramTrack
): PlannerBoard['entries'] {
  const firstRegTermSlot = intake === 'oct-2026' ? 'Y1-2-1' : 'Y1-1-1';
  const s101Id = intake === 'oct-2026' ? 'S101-2-1' : 'S101-1-1';
  const s102Id = intake === 'oct-2026' ? 'S102-2-1' : 'S102-1-1';
  const reqAId = TRACK_RULES[track].reqACode;
  const firstTermStatus = intake === 'oct-2026' ? 'completed' : 'planned';

  return [
    {
      entryId: `req-${reqAId}`,
      offeringId: reqAId,
      roadmapSlotId: 'Y2-Research',
      status: 'planned',
    },
    {
      entryId: 'req-S101',
      offeringId: s101Id,
      roadmapSlotId: firstRegTermSlot,
      status: firstTermStatus,
    },
    {
      entryId: 'req-S102',
      offeringId: s102Id,
      roadmapSlotId: firstRegTermSlot,
      status: firstTermStatus,
    },
    {
      entryId: 'req-S401',
      offeringId: 'S401',
      roadmapSlotId: 'Y2-Research',
      status: 'planned',
    },
  ];
}

export function createStarterBoards(): PlannerBoard[] {
  const now = new Date().toISOString();
  const sampleBoard: PlannerBoard = {
    id: 'board-oct2026-is-main',
    name: "Oct 2026 · IS Master's Roadmap",
    major: 'IS',
    track: 'master-thesis',
    intake: 'oct-2026',
    subTrack: 'none',
    customCourses: [],
    updatedAt: now,
    entries: [
      ...makeRequiredEntries('oct-2026', 'master-thesis'),
      // Term 2-1 (Oct–Dec 2026 — just finished Dec 7!)
      {
        entryId: 'seed-I111E',
        offeringId: 'I111E-2-1',
        roadmapSlotId: 'Y1-2-1',
        status: 'completed',
      },
      {
        entryId: 'seed-I217E',
        offeringId: 'I217E-2-1',
        roadmapSlotId: 'Y1-2-1',
        status: 'completed',
      },
      {
        entryId: 'seed-I226E',
        offeringId: 'I226E-2-1',
        roadmapSlotId: 'Y1-2-1',
        status: 'completed',
      },
      // Term 2-2 (Dec 9, 2026 – Feb 4, 2027 — current registration window!)
      {
        entryId: 'seed-I233E',
        offeringId: 'I233E-2-2',
        roadmapSlotId: 'Y1-2-2',
        status: 'in-progress',
      },
      {
        entryId: 'seed-I239E',
        offeringId: 'I239E-2-2',
        roadmapSlotId: 'Y1-2-2',
        status: 'in-progress',
      },
      {
        entryId: 'seed-I659E',
        offeringId: 'I659E-2-2',
        roadmapSlotId: 'Y1-2-2',
        status: 'planned',
      },
      {
        entryId: 'seed-K427E',
        offeringId: 'K427E-2-2',
        roadmapSlotId: 'Y1-2-2',
        status: 'planned',
      },
    ],
  };

  const cleanBoard: PlannerBoard = {
    id: 'board-oct2026-is-clean',
    name: 'Blank IS Board (Required Only)',
    major: 'IS',
    track: 'master-thesis',
    intake: 'oct-2026',
    subTrack: 'none',
    customCourses: [],
    updatedAt: now,
    entries: makeRequiredEntries('oct-2026', 'master-thesis'),
  };

  return [sampleBoard, cleanBoard];
}

export function createNewBoard(params: {
  name: string;
  major: MajorArea;
  track: ProgramTrack;
  intake: IntakeCohort;
  includeRequired: boolean;
}): PlannerBoard {
  const id = `board-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  return {
    id,
    name: params.name.trim() || 'Untitled Degree Plan',
    major: params.major,
    track: params.track,
    intake: params.intake,
    subTrack: 'none',
    customCourses: [],
    entries: params.includeRequired
      ? makeRequiredEntries(params.intake, params.track)
      : [],
    updatedAt: new Date().toISOString(),
  };
}

export function loadSavedBoards(): { boards: PlannerBoard[]; activeId: string } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const savedActive = localStorage.getItem(ACTIVE_BOARD_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PlannerBoard[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        const activeId = parsed.some((b) => b.id === savedActive)
          ? (savedActive as string)
          : parsed[0].id;
        return { boards: parsed, activeId };
      }
    }
  } catch {
    // Fallback to starter boards if storage is unavailable or corrupted
  }
  const starters = createStarterBoards();
  return { boards: starters, activeId: starters[0].id };
}

export function saveBoardsToStorage(boards: PlannerBoard[], activeId: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(boards));
    localStorage.setItem(ACTIVE_BOARD_KEY, activeId);
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function isLocalDiskApiHost(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1';
}

export async function loadBoardsFromDisk(): Promise<{
  boards: PlannerBoard[];
  activeId: string;
  savedAt?: string;
} | null> {
  if (!isLocalDiskApiHost()) return null;
  try {
    const res = await fetch('/api/boards', { cache: 'no-store' });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      exists?: boolean;
      boards?: PlannerBoard[];
      activeId?: string;
      savedAt?: string;
    };
    if (data.exists && Array.isArray(data.boards) && data.boards.length > 0) {
      const activeId = data.boards.some((b) => b.id === data.activeId)
        ? (data.activeId as string)
        : data.boards[0].id;
      return { boards: data.boards, activeId, savedAt: data.savedAt };
    }
    return null;
  } catch {
    return null;
  }
}

export async function saveBoardsToDisk(
  boards: PlannerBoard[],
  activeId: string
): Promise<boolean> {
  if (!isLocalDiskApiHost()) return false;
  try {
    const res = await fetch('/api/boards', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ boards, activeId }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
