import { getRoadmapSlotsForIntake, JAIST_CATALOG_2026 } from '../data/jaistCatalog2026';
import type {
  CourseDivision,
  CourseOffering,
  MajorArea,
  PeriodNum,
  PlannedCourseEntry,
  PlannerBoard,
  Weekday,
} from '../types/planner';
import { DIVISION_META, TRACK_RULES } from './divisionMeta';

export interface EvaluatedEntry {
  entry: PlannedCourseEntry;
  offering: CourseOffering;
  effectiveDivision: CourseDivision;
  countedCredits: number;
  overflowCredits: number;
  isDuplicateBaseCode: boolean;
  isTrackMismatch: boolean;
  isRestrictedTrackWarning: boolean;
  clashesWith: Array<{ code: string; day: Weekday; period: PeriodNum }>;
  reasons: string[];
}

export interface DivisionBucketSummary {
  division: CourseDivision;
  entries: EvaluatedEntry[];
  countedEntries: EvaluatedEntry[];
  overflowEntries: EvaluatedEntry[];
  rawCredits: number;
  countedCredits: number;
  earnedCredits: number;
  overflowCredits: number;
  cap: number | null;
  min: number;
  satisfied: boolean;
}

export interface TermLoadSummary {
  slotId: string;
  rawCredits: number;
  regCapTargetCredits: number; // excludes ReqA/ReqB & Summer/Winter per Section 4.2.3
  exceedsRecommended10: boolean;
  clashCount: number;
}

export interface ProposalGateStatus {
  deadlineLabel: string;
  hasS101: boolean;
  hasS102: boolean;
  year1BscCredits: number;
  year1EligibleTotalCredits: number; // >= 10 excluding ReqB & Opt
  ready: boolean;
}

export interface SubTrackStatus {
  fiveD?: {
    specialtyCredits: number; // Intr (max 2) + Bsc + Tech >= 18
    ready: boolean;
  };
  jaistHuman?: {
    hasEthics: boolean;
    hasDataPrac: boolean;
    completedFields: string[];
    ready: boolean;
  };
  coCreationCount: number;
  coCreationReady: boolean;
}

export interface BoardEvaluation {
  catalogMap: Map<string, CourseOffering>;
  evaluatedEntries: Map<string, EvaluatedEntry>;
  buckets: Record<CourseDivision, DivisionBucketSummary>;
  termLoads: Record<string, TermLoadSummary>;
  requiredACounted: number;
  requiredBCounted: number;
  hasS101: boolean;
  hasS102: boolean;
  hasMinorOrIntern: boolean;
  electiveCounted: number;
  electiveTarget: number;
  totalCounted: number;
  totalEarned: number;
  totalRaw: number;
  totalOverflow: number;
  totalTarget: number;
  bscSatisfied: boolean;
  degreeSatisfied: boolean;
  totalClashPairs: number;
  duplicateCodes: string[];
  proposalGate: ProposalGateStatus;
  subTrackStatus: SubTrackStatus;
}

export function resolveDivisionForMajor(
  offering: CourseOffering,
  major: MajorArea,
  isJaistHuman: boolean
): CourseDivision {
  const raw = offering.masterDiv[major];
  if (!raw) {
    return 'Opt';
  }
  if (offering.jaistHuman?.restrictedToTrack && !isJaistHuman) {
    return 'Opt';
  }
  return raw;
}

export function evaluateBoard(board: PlannerBoard): BoardEvaluation {
  const catalogMap = new Map<string, CourseOffering>();
  for (const c of JAIST_CATALOG_2026) {
    catalogMap.set(c.id, c);
  }
  for (const custom of board.customCourses) {
    catalogMap.set(custom.id, custom);
  }

  const trackRule = TRACK_RULES[board.track];
  const isJaistHuman = board.subTrack === 'jaist-human';
  const roadmapSlots = getRoadmapSlotsForIntake(board.intake);
  const slotIndexMap = new Map(roadmapSlots.map((s, idx) => [s.slotId, { slot: s, idx }]));

  // Detect timetable clashes per roadmapSlotId (including 2-term spanning courses!)
  // Map key: `${slotId}::${day}::${period}` -> list of { entryId, code }
  const cellOccupancy = new Map<string, Array<{ entryId: string; code: string }>>();

  const occupy = (slotId: string, day: Weekday, period: PeriodNum, entryId: string, code: string) => {
    const key = `${slotId}::${day}::${period}`;
    const list = cellOccupancy.get(key) ?? [];
    list.push({ entryId, code });
    cellOccupancy.set(key, list);
  };

  for (const entry of board.entries) {
    const off = catalogMap.get(entry.offeringId);
    if (!off || off.meetings.length === 0) continue;
    for (const m of off.meetings) {
      occupy(entry.roadmapSlotId, m.day, m.period, entry.entryId, off.code);
    }
    // Check if offering spans into the immediately following term in the same year
    if (off.spansTerm) {
      const slotInfo = slotIndexMap.get(entry.roadmapSlotId);
      if (slotInfo) {
        const nextSlot = roadmapSlots.find(
          (s, idx) => idx > slotInfo.idx && s.yearNum === slotInfo.slot.yearNum && s.term === off.spansTerm
        );
        if (nextSlot) {
          for (const m of off.meetings) {
            occupy(nextSlot.slotId, m.day, m.period, entry.entryId, off.code);
          }
        }
      }
    }
  }

  // Build clash lookup per entryId
  const clashesByEntry = new Map<string, Array<{ code: string; day: Weekday; period: PeriodNum }>>();
  let totalClashCells = 0;
  const clashCountBySlot: Record<string, number> = {};

  for (const [key, occupants] of cellOccupancy.entries()) {
    if (occupants.length > 1) {
      totalClashCells += 1;
      const [slotId, day, periodStr] = key.split('::');
      const period = Number(periodStr) as PeriodNum;
      clashCountBySlot[slotId] = (clashCountBySlot[slotId] ?? 0) + 1;
      for (const occ of occupants) {
        const others = occupants.filter((o) => o.entryId !== occ.entryId);
        const existing = clashesByEntry.get(occ.entryId) ?? [];
        for (const other of others) {
          if (!existing.some((e) => e.code === other.code && e.day === day && e.period === period)) {
            existing.push({ code: other.code, day: day as Weekday, period });
          }
        }
        clashesByEntry.set(occ.entryId, existing);
      }
    }
  }

  // Order entries chronologically (completed first, then slot order) so caps & duplicates allocate predictably
  const sortedEntries = [...board.entries].sort((a, b) => {
    const statusRank = (s: PlannedCourseEntry['status']) =>
      s === 'completed' ? 0 : s === 'in-progress' ? 1 : 2;
    const diff = statusRank(a.status) - statusRank(b.status);
    if (diff !== 0) return diff;
    const idxA = slotIndexMap.get(a.roadmapSlotId)?.idx ?? 99;
    const idxB = slotIndexMap.get(b.roadmapSlotId)?.idx ?? 99;
    return idxA - idxB;
  });

  const seenBaseCodes = new Set<string>();
  const duplicateCodesSet = new Set<string>();
  let usedMinorOrIntern = false;
  let usedReqA = false;

  const divisionAllocated: Record<CourseDivision, number> = {
    ReqA: 0,
    ReqB: 0,
    GE: 0,
    GLA: 0,
    Intr: 0,
    Bsc: 0,
    Tech: 0,
    Opt: 0,
  };

  const evaluatedEntries = new Map<string, EvaluatedEntry>();
  const bucketsInit: Record<CourseDivision, EvaluatedEntry[]> = {
    ReqA: [],
    ReqB: [],
    Bsc: [],
    Tech: [],
    Intr: [],
    GLA: [],
    GE: [],
    Opt: [],
  };

  for (const entry of sortedEntries) {
    const offering = catalogMap.get(entry.offeringId);
    if (!offering) continue;

    const rawDiv = offering.masterDiv[board.major];
    const isRestrictedWarning = Boolean(
      offering.jaistHuman?.restrictedToTrack && !isJaistHuman
    );
    const effectiveDivision: CourseDivision =
      !rawDiv || isRestrictedWarning ? 'Opt' : rawDiv;

    const reasons: string[] = [];
    let isDuplicateBaseCode = false;
    let isTrackMismatch = false;

    if (seenBaseCodes.has(offering.baseCode)) {
      isDuplicateBaseCode = true;
      duplicateCodesSet.add(offering.baseCode);
      reasons.push(`Duplicate of ${offering.baseCode} (J/E versions count once)`);
    } else {
      seenBaseCodes.add(offering.baseCode);
    }

    if (!rawDiv) {
      reasons.push(`Not countable for ${board.major} Master's completion`);
    } else if (isRestrictedWarning) {
      reasons.push('Restricted to JAIST×Human course students');
    }

    let countedCredits = 0;
    let overflowCredits = 0;

    if (isDuplicateBaseCode || effectiveDivision === 'Opt') {
      countedCredits = 0;
      overflowCredits = offering.credits;
    } else if (effectiveDivision === 'ReqA') {
      if (offering.requiredRole !== trackRule.reqACode) {
        isTrackMismatch = true;
        countedCredits = 0;
        overflowCredits = offering.credits;
        reasons.push(`Selected track requires ${trackRule.reqACode}, not ${offering.code}`);
      } else if (usedReqA) {
        countedCredits = 0;
        overflowCredits = offering.credits;
      } else {
        usedReqA = true;
        countedCredits = offering.credits;
        divisionAllocated.ReqA += countedCredits;
      }
    } else if (effectiveDivision === 'ReqB') {
      if (offering.requiredRole === 'S401' || offering.requiredRole === 'S402') {
        if (usedMinorOrIntern) {
          isTrackMismatch = true;
          countedCredits = 0;
          overflowCredits = offering.credits;
          reasons.push('Only one of S401 (Minor Research) or S402 (Internship) counts');
        } else {
          usedMinorOrIntern = true;
          countedCredits = offering.credits;
          divisionAllocated.ReqB += countedCredits;
        }
      } else {
        countedCredits = offering.credits;
        divisionAllocated.ReqB += countedCredits;
      }
    } else {
      // Elective divisions: GE (<=2), GLA (<=4), Intr (<=4), Bsc (no max), Tech (no max)
      const cap = DIVISION_META[effectiveDivision].cap;
      if (cap === null) {
        countedCredits = offering.credits;
        divisionAllocated[effectiveDivision] += countedCredits;
      } else {
        const remainingRoom = Math.max(0, cap - divisionAllocated[effectiveDivision]);
        countedCredits = Math.min(offering.credits, remainingRoom);
        overflowCredits = offering.credits - countedCredits;
        divisionAllocated[effectiveDivision] += countedCredits;
        if (overflowCredits > 0) {
          reasons.push(
            `Exceeds ${effectiveDivision} ${cap}-credit cap (${overflowCredits} cr overflow)`
          );
        }
      }
    }

    const clashesWith = clashesByEntry.get(entry.entryId) ?? [];
    if (clashesWith.length > 0) {
      const uniqueCodes = Array.from(new Set(clashesWith.map((c) => c.code)));
      reasons.push(`Schedule overlap with ${uniqueCodes.join(', ')}`);
    }

    const ev: EvaluatedEntry = {
      entry,
      offering,
      effectiveDivision,
      countedCredits,
      overflowCredits,
      isDuplicateBaseCode,
      isTrackMismatch,
      isRestrictedTrackWarning: isRestrictedWarning,
      clashesWith,
      reasons,
    };

    evaluatedEntries.set(entry.entryId, ev);
    bucketsInit[effectiveDivision].push(ev);
  }

  // Compute bucket summaries
  const hasS101 = bucketsInit.ReqB.some(
    (e) => e.offering.requiredRole === 'S101' && e.countedCredits > 0
  );
  const hasS102 = bucketsInit.ReqB.some(
    (e) => e.offering.requiredRole === 'S102' && e.countedCredits > 0
  );
  const hasMinorOrIntern = bucketsInit.ReqB.some(
    (e) =>
      (e.offering.requiredRole === 'S401' || e.offering.requiredRole === 'S402') &&
      e.countedCredits > 0
  );

  const buckets = {} as Record<CourseDivision, DivisionBucketSummary>;
  for (const divKey of Object.keys(DIVISION_META) as CourseDivision[]) {
    const list = bucketsInit[divKey];
    const meta = DIVISION_META[divKey];
    const rawCredits = list.reduce((s, e) => s + e.offering.credits, 0);
    const countedCredits = list.reduce((s, e) => s + e.countedCredits, 0);
    const earnedCredits = list
      .filter((e) => e.entry.status === 'completed')
      .reduce((s, e) => s + e.countedCredits, 0);
    const overflowCredits = list.reduce((s, e) => s + e.overflowCredits, 0);

    const min = divKey === 'ReqA' ? trackRule.reqACredits : meta.min;
    let satisfied = countedCredits >= min;
    if (divKey === 'ReqB') {
      satisfied = hasS101 && hasS102 && hasMinorOrIntern && countedCredits >= 4;
    }

    buckets[divKey] = {
      division: divKey,
      entries: list,
      countedEntries: list.filter((e) => e.countedCredits > 0),
      overflowEntries: list.filter((e) => e.overflowCredits > 0),
      rawCredits,
      countedCredits,
      earnedCredits,
      overflowCredits,
      cap: divKey === 'ReqA' ? trackRule.reqACredits : meta.cap,
      min,
      satisfied,
    };
  }

  // Compute Term Loads (Section 4.2.3: 10-credit guideline excludes ReqA/ReqB and Summer/Winter)
  const termLoads: Record<string, TermLoadSummary> = {};
  for (const slot of roadmapSlots) {
    const inSlot = Array.from(evaluatedEntries.values()).filter(
      (e) => e.entry.roadmapSlotId === slot.slotId
    );
    const rawCredits = inSlot.reduce((s, e) => s + e.offering.credits, 0);
    const isIntensiveOrResearch =
      slot.term === 'Summer' || slot.term === 'Winter' || slot.term === 'Research';
    const regCapTargetCredits = isIntensiveOrResearch
      ? 0
      : inSlot
          .filter(
            (e) =>
              e.offering.school !== 'Required' &&
              e.effectiveDivision !== 'ReqA' &&
              e.effectiveDivision !== 'ReqB'
          )
          .reduce((s, e) => s + e.offering.credits, 0);

    termLoads[slot.slotId] = {
      slotId: slot.slotId,
      rawCredits,
      regCapTargetCredits,
      exceedsRecommended10: !isIntensiveOrResearch && regCapTargetCredits > 10,
      clashCount: clashCountBySlot[slot.slotId] ?? 0,
    };
  }

  const requiredACounted = buckets.ReqA.countedCredits;
  const requiredBCounted = buckets.ReqB.countedCredits;
  const electiveCounted =
    buckets.GE.countedCredits +
    buckets.GLA.countedCredits +
    buckets.Intr.countedCredits +
    buckets.Bsc.countedCredits +
    buckets.Tech.countedCredits;

  const totalCounted = requiredACounted + requiredBCounted + electiveCounted;
  const totalEarned = (Object.values(buckets) as DivisionBucketSummary[]).reduce(
    (s, b) => s + b.earnedCredits,
    0
  );
  const totalRaw = (Object.values(buckets) as DivisionBucketSummary[]).reduce(
    (s, b) => s + b.rawCredits,
    0
  );
  const totalOverflow = (Object.values(buckets) as DivisionBucketSummary[]).reduce(
    (s, b) => s + b.overflowCredits,
    0
  );

  const bscSatisfied = buckets.Bsc.countedCredits >= 6;
  const degreeSatisfied =
    buckets.ReqA.satisfied &&
    buckets.ReqB.satisfied &&
    bscSatisfied &&
    electiveCounted >= trackRule.electiveMin &&
    totalCounted >= trackRule.totalMin &&
    totalClashCells === 0;

  // Year-1 Research Proposal Gate (Section VII.3.2(3))
  const year1SlotIds = new Set(
    roadmapSlots.filter((s) => s.yearNum === 1).map((s) => s.slotId)
  );
  const year1Entries = Array.from(evaluatedEntries.values()).filter(
    (e) => year1SlotIds.has(e.entry.roadmapSlotId) && !e.isDuplicateBaseCode
  );
  const y1HasS101 = year1Entries.some((e) => e.offering.requiredRole === 'S101');
  const y1HasS102 = year1Entries.some((e) => e.offering.requiredRole === 'S102');
  const year1BscCredits = year1Entries
    .filter((e) => e.effectiveDivision === 'Bsc')
    .reduce((s, e) => s + e.offering.credits, 0);
  const year1EligibleTotalCredits = year1Entries
    .filter(
      (e) =>
        e.effectiveDivision !== 'ReqA' &&
        e.effectiveDivision !== 'ReqB' &&
        e.effectiveDivision !== 'Opt'
    )
    .reduce((s, e) => s + e.offering.credits, 0);

  const proposalGate: ProposalGateStatus = {
    deadlineLabel:
      board.intake === 'oct-2026' ? 'Sep 30, 2027 · End of Yr 1' : 'Mar 31 · End of Yr 1',
    hasS101: y1HasS101,
    hasS102: y1HasS102,
    year1BscCredits,
    year1EligibleTotalCredits,
    ready: y1HasS101 && y1HasS102 && year1BscCredits >= 6 && year1EligibleTotalCredits >= 10,
  };

  // Sub-track checks (5D, JAISTxHuman, Co-Creation AI)
  const nonDupValid = Array.from(evaluatedEntries.values()).filter(
    (e) => !e.isDuplicateBaseCode
  );

  const fiveDSpecialty =
    Math.min(2, buckets.Intr.rawCredits) + buckets.Bsc.rawCredits + buckets.Tech.rawCredits;

  const hasJhEthics = nonDupValid.some(
    (e) => e.offering.baseCode === 'I493' || e.offering.baseCode === 'I661'
  );
  const hasJhDataPrac = nonDupValid.some(
    (e) => e.offering.baseCode === 'I494' || e.offering.baseCode === 'I662'
  );
  const jhFields: string[] = [];
  for (const field of ['AI', 'Interaction', 'Cybersecurity', 'Human'] as const) {
    const hasLec = nonDupValid.some(
      (e) => e.offering.jaistHuman?.field === field && e.offering.jaistHuman?.kind === 'Lecture'
    );
    const hasPrac = nonDupValid.some(
      (e) => e.offering.jaistHuman?.field === field && e.offering.jaistHuman?.kind === 'Practice'
    );
    if (hasLec && hasPrac) {
      jhFields.push(field);
    }
  }

  const coCreationCodes = new Set(
    nonDupValid.filter((e) => e.offering.coCreationAI).map((e) => e.offering.baseCode)
  );

  const subTrackStatus: SubTrackStatus = {
    fiveD:
      board.subTrack === '5d' || board.track === 'doctoral-survey'
        ? {
            specialtyCredits: fiveDSpecialty,
            ready: fiveDSpecialty >= 18,
          }
        : undefined,
    jaistHuman:
      board.subTrack === 'jaist-human'
        ? {
            hasEthics: hasJhEthics,
            hasDataPrac: hasJhDataPrac,
            completedFields: jhFields,
            ready: hasJhEthics && hasJhDataPrac && jhFields.length >= 2,
          }
        : undefined,
    coCreationCount: coCreationCodes.size,
    coCreationReady: coCreationCodes.size >= 3,
  };

  return {
    catalogMap,
    evaluatedEntries,
    buckets,
    termLoads,
    requiredACounted,
    requiredBCounted,
    hasS101,
    hasS102,
    hasMinorOrIntern,
    electiveCounted,
    electiveTarget: trackRule.electiveMin,
    totalCounted,
    totalEarned,
    totalRaw,
    totalOverflow,
    totalTarget: trackRule.totalMin,
    bscSatisfied,
    degreeSatisfied,
    totalClashPairs: totalClashCells,
    duplicateCodes: Array.from(duplicateCodesSet),
    proposalGate,
    subTrackStatus,
  };
}
