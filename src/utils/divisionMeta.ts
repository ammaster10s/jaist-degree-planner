import type { CourseDivision, MajorArea, ProgramTrack } from '../types/planner';

export interface DivisionStyleMeta {
  code: CourseDivision;
  shortLabel: string;
  fullLabel: string;
  ruleSummary: string;
  cap: number | null;
  min: number;
}

export const DIVISION_META: Record<CourseDivision, DivisionStyleMeta> = {
  ReqA: {
    code: 'ReqA',
    shortLabel: 'Req A',
    fullLabel: 'Required Courses A — Major Research',
    ruleSummary: 'S201 Thesis (8 cr), S202 Report (2 cr), or S203 Survey (2 cr)',
    cap: null,
    min: 2,
  },
  ReqB: {
    code: 'ReqB',
    shortLabel: 'Req B',
    fullLabel: 'Required Courses B — Innovation & Minor',
    ruleSummary: 'S101 (1 cr) + S102 (1 cr) + S401 Minor or S402 Internship (2 cr)',
    cap: 4,
    min: 4,
  },
  Bsc: {
    code: 'Bsc',
    shortLabel: 'Bsc',
    fullLabel: 'Basic Courses (Bsc)',
    ruleSummary: '6 credits or more required · No upper limit',
    cap: null,
    min: 6,
  },
  Tech: {
    code: 'Tech',
    shortLabel: 'Tech',
    fullLabel: 'Technical Courses (Tech)',
    ruleSummary: 'No maximum · All credits count toward electives',
    cap: null,
    min: 0,
  },
  Intr: {
    code: 'Intr',
    shortLabel: 'Intr',
    fullLabel: 'Introductory Courses (Intr)',
    ruleSummary: 'Up to 4 credits counted (excess overflows)',
    cap: 4,
    min: 0,
  },
  GLA: {
    code: 'GLA',
    shortLabel: 'GLA',
    fullLabel: 'Global Liberal Arts (GLA)',
    ruleSummary: 'Up to 4 credits counted (excess overflows)',
    cap: 4,
    min: 0,
  },
  GE: {
    code: 'GE',
    shortLabel: 'GE',
    fullLabel: 'Global Education (GE)',
    ruleSummary: 'Up to 2 credits counted (excess overflows)',
    cap: 2,
    min: 0,
  },
  Opt: {
    code: 'Opt',
    shortLabel: 'Opt',
    fullLabel: 'Optional / Non-Counted (Opt)',
    ruleSummary: '0 credits counted toward degree completion',
    cap: 0,
    min: 0,
  },
};

export const MAJOR_LABELS: Record<MajorArea, { short: string; full: string }> = {
  IS: { short: 'IS', full: 'Information Science' },
  KS: { short: 'KS', full: 'Knowledge Science' },
  MS: { short: 'MS', full: 'Materials Science' },
};

export const TRACK_RULES: Record<
  ProgramTrack,
  {
    label: string;
    reqACode: 'S201' | 'S202' | 'S203';
    reqACredits: number;
    reqBCredits: number;
    electiveMin: number;
    totalMin: number;
  }
> = {
  'master-thesis': {
    label: "Master's Thesis Project",
    reqACode: 'S201',
    reqACredits: 8,
    reqBCredits: 4,
    electiveMin: 20,
    totalMin: 32,
  },
  'research-project': {
    label: 'Research Project Report',
    reqACode: 'S202',
    reqACredits: 2,
    reqBCredits: 4,
    electiveMin: 26,
    totalMin: 32,
  },
  'doctoral-survey': {
    label: 'Survey for Doctoral Plan (5D)',
    reqACode: 'S203',
    reqACredits: 2,
    reqBCredits: 4,
    electiveMin: 28,
    totalMin: 34,
  },
};
