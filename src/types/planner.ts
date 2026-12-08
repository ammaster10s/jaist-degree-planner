export type MajorArea = 'IS' | 'KS' | 'MS';

export type ProgramTrack =
  | 'master-thesis' // S201 (8) + ReqB (4) + Electives (>=20) = 32+
  | 'research-project' // S202 (2) + ReqB (4) + Electives (>=26) = 32+
  | 'doctoral-survey'; // S203 (2) + ReqB (4) + Electives (>=28) = 34+ (5D)

export type IntakeCohort = 'oct-2026' | 'apr-2026' | 'apr-2027';

export type SpecialSubTrack = 'none' | '5d' | 'jaist-human';

export type CourseDivision =
  | 'ReqA'
  | 'ReqB'
  | 'GE'
  | 'GLA'
  | 'Intr'
  | 'Bsc'
  | 'Tech'
  | 'Opt';

export type TermId =
  | '1-1'
  | '1-2'
  | 'Summer'
  | '2-1'
  | '2-2'
  | 'Winter'
  | 'Research';

export type Weekday = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri';
export type PeriodNum = 1 | 2 | 3 | 4 | 5;

export interface ClassMeeting {
  day: Weekday;
  period: PeriodNum;
  note?: string;
}

export interface JaistHumanMeta {
  level: 'M' | 'D';
  category: 'Common-Ethics' | 'Common-DataPrac' | 'Common-Recommended' | 'Field';
  field?: 'AI' | 'Interaction' | 'Cybersecurity' | 'Human';
  kind?: 'Lecture' | 'Practice';
  restrictedToTrack?: boolean;
}

export interface CourseOffering {
  id: string;
  code: string;
  baseCode: string;
  title: string;
  credits: number;
  language: 'E' | 'J' | 'EJ';
  term: TermId;
  spansTerm?: TermId;
  school: 'Required' | 'KS' | 'IS' | 'MS' | 'Nano' | 'Individual' | 'Custom';
  masterDiv: Record<MajorArea, CourseDivision | null>;
  requiredRole?:
    | 'S201'
    | 'S202'
    | 'S203'
    | 'S101'
    | 'S102'
    | 'S401'
    | 'S402';
  instructors: string;
  room?: string;
  meetings: ClassMeeting[];
  intensiveDates?: string;
  offeredIn2026: boolean;
  alternateYear?: boolean;
  jaistHuman?: JaistHumanMeta;
  coCreationAI?: boolean;
  notes?: string;
  isCustom?: boolean;
}

export type EnrollmentStatus = 'planned' | 'in-progress' | 'completed';

/**
 * Concrete academic semester slot in a student's 2-year roadmap,
 * e.g. "2026-2-2" (Dec 2026 - Feb 2027) vs "2027-2-2" (Dec 2027 - Feb 2028)
 */
export interface RoadmapTermSlot {
  slotId: string; // e.g. 'Y1-2-1', 'Y1-2-2', 'Y1-Winter', 'Y1-1-1', 'Y1-1-2', 'Y1-Summer', 'Y2-...'
  term: TermId;
  yearNum: 1 | 2;
  calendarLabel: string; // e.g. "Dec 9 – Feb 4"
  monthBadge: string; // e.g. "Dec – Feb (Yr 1)"
  academicYearLabel: string; // e.g. "2026–2027"
  examDates?: string;
  registrationWindow?: string;
}

export interface PlannedCourseEntry {
  entryId: string;
  offeringId: string;
  roadmapSlotId: string; // Which Year 1 / Year 2 term instance this is taken in
  status: EnrollmentStatus;
  note?: string;
}

export interface CustomCourseDefinition extends CourseOffering {
  isCustom: true;
}

export interface PlannerBoard {
  id: string;
  name: string;
  major: MajorArea;
  track: ProgramTrack;
  intake: IntakeCohort;
  subTrack: SpecialSubTrack;
  entries: PlannedCourseEntry[];
  customCourses: CustomCourseDefinition[];
  updatedAt: string;
}
