import { PERIOD_TIMES } from '../data/jaistCatalog2026';
import type {
  CourseOffering,
  MajorArea,
  PeriodNum,
  PlannedCourseEntry,
  PlannerBoard,
  RoadmapTermSlot,
  TermId,
  Weekday,
} from '../types/planner';
import { type BoardEvaluation, resolveDivisionForMajor } from './creditEngine';
import { DIVISION_META } from './divisionMeta';

export interface ActiveTermEnrolledCourse {
  entry: PlannedCourseEntry;
  offering: CourseOffering;
  isContinuationSpan: boolean;
  tutorialDay: Weekday | null;
}

export interface CalendarExportOptions {
  includeTutorials: boolean;
  includeExams: boolean;
  applySubstituteDays: boolean;
}

interface PeriodClock {
  startH: number;
  startM: number;
  endH: number;
  endM: number;
}

const PERIOD_CLOCKS: Record<PeriodNum, PeriodClock> = {
  1: { startH: 9, startM: 0, endH: 10, endM: 40 },
  2: { startH: 10, startM: 50, endH: 12, endM: 30 },
  3: { startH: 13, startM: 30, endH: 15, endM: 10 },
  4: { startH: 15, startM: 20, endH: 17, endM: 0 },
  5: { startH: 17, startM: 10, endH: 18, endM: 50 },
};

const WEEKDAY_TO_JS_DAY: Record<Weekday, number> = {
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
};

const JS_DAY_TO_WEEKDAY: Record<number, Weekday | undefined> = {
  1: 'Mon',
  2: 'Tue',
  3: 'Wed',
  4: 'Thu',
  5: 'Fri',
};

const WEEKDAY_TO_ICS_BYDAY: Record<Weekday, string> = {
  Mon: 'MO',
  Tue: 'TU',
  Wed: 'WE',
  Thu: 'TH',
  Fri: 'FR',
};

interface OfficialTermCalendar {
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  holidays: Set<string>; // YYYY-MM-DD dates with no classes
  substituteWeekdays: Record<string, Weekday>; // YYYY-MM-DD -> weekday schedule followed
  examMap: Array<{
    date: string; // YYYY-MM-DD
    examPeriod: PeriodNum;
    sourceDay: Weekday;
    sourcePeriod: PeriodNum;
  }>;
  notes: string[];
}

function expandDateRange(startIso: string, endIso: string): string[] {
  const out: string[] = [];
  const [sy, sm, sd] = startIso.split('-').map(Number);
  const [ey, em, ed] = endIso.split('-').map(Number);
  const cur = new Date(Date.UTC(sy, sm - 1, sd));
  const end = new Date(Date.UTC(ey, em - 1, ed));
  while (cur <= end) {
    out.push(cur.toISOString().slice(0, 10));
    cur.setUTCDate(cur.getUTCDate() + 1);
  }
  return out;
}

// Official JAIST 2026-2027 Academic Calendar & Examination Timetable (risyu-annai_2026_e.pdf pp. 6 & 59)
const OFFICIAL_CALENDARS_2026: Record<'1-1' | '1-2' | '2-1' | '2-2', OfficialTermCalendar> = {
  '1-1': {
    startDate: '2026-04-13',
    endDate: '2026-06-04',
    holidays: new Set(['2026-04-29', '2026-05-04', '2026-05-05', '2026-05-06']),
    substituteWeekdays: { '2026-05-07': 'Wed' },
    examMap: [
      { date: '2026-06-08', examPeriod: 1, sourceDay: 'Mon', sourcePeriod: 1 },
      { date: '2026-06-08', examPeriod: 2, sourceDay: 'Mon', sourcePeriod: 2 },
      { date: '2026-06-08', examPeriod: 3, sourceDay: 'Wed', sourcePeriod: 1 },
      { date: '2026-06-08', examPeriod: 4, sourceDay: 'Mon', sourcePeriod: 4 },
      { date: '2026-06-08', examPeriod: 5, sourceDay: 'Mon', sourcePeriod: 5 },
      { date: '2026-06-09', examPeriod: 1, sourceDay: 'Tue', sourcePeriod: 1 },
      { date: '2026-06-09', examPeriod: 2, sourceDay: 'Tue', sourcePeriod: 2 },
      { date: '2026-06-09', examPeriod: 4, sourceDay: 'Tue', sourcePeriod: 4 },
      { date: '2026-06-09', examPeriod: 5, sourceDay: 'Tue', sourcePeriod: 5 },
    ],
    notes: ['May 7 follows the Wednesday schedule.'],
  },
  '1-2': {
    startDate: '2026-06-12',
    endDate: '2026-07-31',
    holidays: new Set(['2026-07-20']),
    substituteWeekdays: { '2026-07-31': 'Mon' },
    examMap: [
      { date: '2026-08-03', examPeriod: 1, sourceDay: 'Mon', sourcePeriod: 1 },
      { date: '2026-08-03', examPeriod: 2, sourceDay: 'Mon', sourcePeriod: 2 },
      { date: '2026-08-03', examPeriod: 3, sourceDay: 'Wed', sourcePeriod: 1 },
      { date: '2026-08-03', examPeriod: 4, sourceDay: 'Mon', sourcePeriod: 4 },
      { date: '2026-08-03', examPeriod: 5, sourceDay: 'Mon', sourcePeriod: 5 },
      { date: '2026-08-04', examPeriod: 1, sourceDay: 'Tue', sourcePeriod: 1 },
      { date: '2026-08-04', examPeriod: 2, sourceDay: 'Tue', sourcePeriod: 2 },
      { date: '2026-08-04', examPeriod: 4, sourceDay: 'Tue', sourcePeriod: 4 },
      { date: '2026-08-04', examPeriod: 5, sourceDay: 'Tue', sourcePeriod: 5 },
    ],
    notes: ['July 31 follows the Monday schedule.'],
  },
  '2-1': {
    startDate: '2026-10-13',
    endDate: '2026-12-02',
    holidays: new Set(['2026-11-03', '2026-11-23']),
    substituteWeekdays: { '2026-11-25': 'Mon' },
    examMap: [
      { date: '2026-12-03', examPeriod: 1, sourceDay: 'Tue', sourcePeriod: 2 },
      { date: '2026-12-03', examPeriod: 2, sourceDay: 'Tue', sourcePeriod: 1 },
      { date: '2026-12-03', examPeriod: 4, sourceDay: 'Tue', sourcePeriod: 4 },
      { date: '2026-12-03', examPeriod: 5, sourceDay: 'Tue', sourcePeriod: 5 },
      { date: '2026-12-07', examPeriod: 1, sourceDay: 'Mon', sourcePeriod: 1 },
      { date: '2026-12-07', examPeriod: 2, sourceDay: 'Mon', sourcePeriod: 2 },
      { date: '2026-12-07', examPeriod: 3, sourceDay: 'Wed', sourcePeriod: 1 },
      { date: '2026-12-07', examPeriod: 4, sourceDay: 'Mon', sourcePeriod: 4 },
      { date: '2026-12-07', examPeriod: 5, sourceDay: 'Mon', sourcePeriod: 5 },
    ],
    notes: ['November 25 follows the Monday schedule.'],
  },
  '2-2': {
    startDate: '2026-12-09',
    endDate: '2027-02-04',
    holidays: new Set([
      ...expandDateRange('2026-12-26', '2027-01-04'),
      '2027-01-11',
    ]),
    substituteWeekdays: {
      '2027-01-07': 'Mon',
      '2027-01-13': 'Mon',
    },
    examMap: [
      { date: '2027-02-05', examPeriod: 1, sourceDay: 'Mon', sourcePeriod: 2 },
      { date: '2027-02-05', examPeriod: 2, sourceDay: 'Wed', sourcePeriod: 1 },
      { date: '2027-02-05', examPeriod: 3, sourceDay: 'Mon', sourcePeriod: 1 },
      { date: '2027-02-05', examPeriod: 4, sourceDay: 'Mon', sourcePeriod: 4 },
      { date: '2027-02-05', examPeriod: 5, sourceDay: 'Mon', sourcePeriod: 5 },
      { date: '2027-02-08', examPeriod: 1, sourceDay: 'Tue', sourcePeriod: 2 },
      { date: '2027-02-08', examPeriod: 2, sourceDay: 'Tue', sourcePeriod: 1 },
      { date: '2027-02-08', examPeriod: 4, sourceDay: 'Tue', sourcePeriod: 4 },
      { date: '2027-02-08', examPeriod: 5, sourceDay: 'Tue', sourcePeriod: 5 },
    ],
    notes: [
      'Winter Break: Dec 26 – Jan 4 (no classes).',
      'January 7 and January 13 follow the Monday schedule.',
    ],
  },
};

/**
 * Per JAIST Degree Completion Guide Section 1.2 (p. 36):
 * "3rd period (13:30–15:10) is for the tutorial hours for the 1st period class on that day.
 *  Note that K·I·Mxxx Courses held in the afternoon (4th and 5th periods) have no tutorial hours."
 */
export function getTutorialWeekday(offering: CourseOffering): Weekday | null {
  if (!['KS', 'IS', 'MS'].includes(offering.school)) return null;
  const firstPeriodMeeting = offering.meetings.find((m) => m.period === 1);
  return firstPeriodMeeting ? firstPeriodMeeting.day : null;
}

export function getEnrolledOfferingsForSlot(
  board: PlannerBoard,
  evaluation: BoardEvaluation,
  roadmapSlots: RoadmapTermSlot[],
  activeSlot: RoadmapTermSlot
): ActiveTermEnrolledCourse[] {
  const slotIndexMap = new Map(roadmapSlots.map((s, idx) => [s.slotId, { slot: s, idx }]));
  const activeIdx = slotIndexMap.get(activeSlot.slotId)?.idx ?? -1;
  const results: ActiveTermEnrolledCourse[] = [];

  for (const entry of board.entries) {
    const offering = evaluation.catalogMap.get(entry.offeringId);
    if (!offering) continue;

    if (entry.roadmapSlotId === activeSlot.slotId) {
      results.push({
        entry,
        offering,
        isContinuationSpan: false,
        tutorialDay: getTutorialWeekday(offering),
      });
      continue;
    }

    // Check if an earlier term's 2-term spanning course (e.g., I466 / I466S / I486S) carries into activeSlot
    if (offering.spansTerm === activeSlot.term) {
      const entrySlotInfo = slotIndexMap.get(entry.roadmapSlotId);
      if (
        entrySlotInfo &&
        entrySlotInfo.slot.yearNum === activeSlot.yearNum &&
        entrySlotInfo.idx < activeIdx
      ) {
        results.push({
          entry,
          offering,
          isContinuationSpan: true,
          tutorialDay: getTutorialWeekday(offering),
        });
      }
    }
  }

  return results;
}

export function getOfficialCalendarForSlot(
  slot: RoadmapTermSlot
): { calendar: OfficialTermCalendar; isExact2026: boolean } | null {
  if (
    slot.term !== '1-1' &&
    slot.term !== '1-2' &&
    slot.term !== '2-1' &&
    slot.term !== '2-2'
  ) {
    return null;
  }

  // Detect whether this slot corresponds to the published 2026-2027 academic calendar year
  const isExact2026 =
    (slot.term === '1-1' && slot.calendarLabel.includes('2026')) ||
    (slot.term === '1-2' && slot.calendarLabel.includes('2026')) ||
    (slot.term === '2-1' && slot.calendarLabel.includes('2026')) ||
    (slot.term === '2-2' && slot.calendarLabel.includes('Dec 9, 2026'));

  const base = OFFICIAL_CALENDARS_2026[slot.term];
  if (isExact2026) {
    return { calendar: base, isExact2026: true };
  }

  // Shift year for 2027-2028 / 2028-2029 estimated planning slots
  const yearMatch = slot.calendarLabel.match(/\b(20\d{2})\b/);
  const targetStartYear = yearMatch ? Number(yearMatch[1]) : 2027;
  const baseStartYear = Number(base.startDate.slice(0, 4));
  const deltaYears = targetStartYear - baseStartYear;

  const shiftIso = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number);
    return `${y + deltaYears}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  };

  return {
    isExact2026: false,
    calendar: {
      startDate: shiftIso(base.startDate),
      endDate: shiftIso(base.endDate),
      holidays: new Set(),
      substituteWeekdays: {},
      examMap: [],
      notes: ['Estimated term window (confirm official next-year dates on JAIST calendar).'],
    },
  };
}

export function getExamInfoForOffering(
  offering: CourseOffering,
  slot: RoadmapTermSlot
): { date: string; period: PeriodNum; time: string } | null {
  const calInfo = getOfficialCalendarForSlot(slot);
  if (!calInfo || !calInfo.isExact2026) return null;
  if (offering.meetings.length === 0) return null;

  for (const exam of calInfo.calendar.examMap) {
    if (
      offering.meetings.some(
        (m) => m.day === exam.sourceDay && m.period === exam.sourcePeriod
      )
    ) {
      return {
        date: exam.date,
        period: exam.examPeriod,
        time: PERIOD_TIMES[exam.examPeriod].time,
      };
    }
  }
  return null;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatIcsLocalDateTime(isoDate: string, hour: number, minute: number): string {
  return `${isoDate.replace(/-/g, '')}T${pad2(hour)}${pad2(minute)}00`;
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function foldIcsLine(line: string): string {
  const maxLen = 72;
  if (line.length <= maxLen) return line;
  const parts: string[] = [];
  let rest = line;
  while (rest.length > maxLen) {
    parts.push(rest.slice(0, maxLen));
    rest = ' ' + rest.slice(maxLen);
  }
  if (rest.length > 0) parts.push(rest);
  return parts.join('\r\n');
}

function parseClockForMeeting(period: PeriodNum, note?: string): PeriodClock {
  // Handle irregular clock times like I466S "18:00–19:40"
  if (note) {
    const match = note.match(/(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/);
    if (match) {
      return {
        startH: Number(match[1]),
        startM: Number(match[2]),
        endH: Number(match[3]),
        endM: Number(match[4]),
      };
    }
  }
  return PERIOD_CLOCKS[period];
}

function findFirstDateOnWeekday(startIso: string, weekday: Weekday): string {
  const [y, m, d] = startIso.split('-').map(Number);
  const cur = new Date(Date.UTC(y, m - 1, d));
  const targetDay = WEEKDAY_TO_JS_DAY[weekday];
  for (let i = 0; i < 7; i += 1) {
    if (cur.getUTCDay() === targetDay) {
      return cur.toISOString().slice(0, 10);
    }
    cur.setUTCDate(cur.getUTCDate() + 1);
  }
  return startIso;
}

export function generateTermIcs(params: {
  board: PlannerBoard;
  evaluation: BoardEvaluation;
  roadmapSlots: RoadmapTermSlot[];
  activeSlot: RoadmapTermSlot;
  options: CalendarExportOptions;
}): { icsContent: string; eventCount: number; filename: string } {
  const { board, evaluation, roadmapSlots, activeSlot, options } = params;
  const enrolled = getEnrolledOfferingsForSlot(
    board,
    evaluation,
    roadmapSlots,
    activeSlot
  );
  const isJaistHuman = board.subTrack === 'jaist-human';
  const calInfo = getOfficialCalendarForSlot(activeSlot);
  const dtStamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//JAIST Degree Completion & Credit Ledger//2026-2027//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcsText(`JAIST Term ${activeSlot.term} (${activeSlot.monthBadge})`)}`,
    'X-WR-TIMEZONE:Asia/Tokyo',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Tokyo',
    'BEGIN:STANDARD',
    'TZOFFSETFROM:+0900',
    'TZOFFSETTO:+0900',
    'TZNAME:JST',
    'DTSTART:19700101T000000',
    'END:STANDARD',
    'END:VTIMEZONE',
  ];

  let eventCount = 0;
  let seq = 0;

  const pushEvent = (ev: {
    uidSuffix: string;
    summary: string;
    dateIso: string;
    clock: PeriodClock;
    location: string;
    description: string;
    rrule?: string;
  }) => {
    seq += 1;
    eventCount += 1;
    lines.push('BEGIN:VEVENT');
    lines.push(`UID:jaist-${activeSlot.slotId}-${ev.uidSuffix}-${seq}@jaist-credit-ledger`);
    lines.push(`DTSTAMP:${dtStamp}`);
    lines.push(
      `DTSTART;TZID=Asia/Tokyo:${formatIcsLocalDateTime(
        ev.dateIso,
        ev.clock.startH,
        ev.clock.startM
      )}`
    );
    lines.push(
      `DTEND;TZID=Asia/Tokyo:${formatIcsLocalDateTime(
        ev.dateIso,
        ev.clock.endH,
        ev.clock.endM
      )}`
    );
    if (ev.rrule) {
      lines.push(`RRULE:${ev.rrule}`);
    }
    lines.push(`SUMMARY:${escapeIcsText(ev.summary)}`);
    lines.push(`LOCATION:${escapeIcsText(ev.location)}`);
    lines.push(`DESCRIPTION:${escapeIcsText(ev.description)}`);
    lines.push('END:VEVENT');
  };

  if (calInfo) {
    const { calendar, isExact2026 } = calInfo;
    const useExactDates = isExact2026 && options.applySubstituteDays;

    if (useExactDates) {
      // Enumerate every actual class day across the term, skipping holidays & applying substitute weekdays!
      const allDates = expandDateRange(calendar.startDate, calendar.endDate);

      for (const dateIso of allDates) {
        if (calendar.holidays.has(dateIso)) continue;
        const [y, m, d] = dateIso.split('-').map(Number);
        const jsDay = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
        const substituteDay = calendar.substituteWeekdays[dateIso];
        const effectiveWeekday = substituteDay ?? JS_DAY_TO_WEEKDAY[jsDay];
        if (!effectiveWeekday) continue;

        for (const item of enrolled) {
          const { offering, tutorialDay } = item;
          const divCode = resolveDivisionForMajor(
            offering,
            board.major as MajorArea,
            isJaistHuman
          );
          const divLabel = DIVISION_META[divCode].shortLabel;
          const location = offering.room
            ? `${offering.room} (JAIST Ishikawa Campus)`
            : 'JAIST Ishikawa Campus';
          const baseDesc = [
            `Course: ${offering.code} ${offering.title}`,
            `Division (${board.major}): ${divLabel} · ${offering.credits} cr`,
            `Professor: ${offering.instructors || 'TBA'}`,
            `Term ${activeSlot.term} (${activeSlot.calendarLabel})`,
            substituteDay
              ? `Note: Substitute schedule — follows ${substituteDay}. timetable.`
              : null,
            offering.notes ? `Info: ${offering.notes}` : null,
          ]
            .filter(Boolean)
            .join('\n');

          for (const meeting of offering.meetings) {
            if (meeting.day !== effectiveWeekday) continue;
            const clock = parseClockForMeeting(meeting.period, meeting.note);
            pushEvent({
              uidSuffix: `${offering.code}-${dateIso}-p${meeting.period}`,
              summary: `[${divLabel}] ${offering.code} ${offering.title}`,
              dateIso,
              clock,
              location,
              description: baseDesc,
            });
          }

          // Period 3 Tutorial Hour (13:30–15:10) for Period 1 K/I/M courses on that day
          if (options.includeTutorials && tutorialDay === effectiveWeekday) {
            pushEvent({
              uidSuffix: `${offering.code}-${dateIso}-tut`,
              summary: `[Tutorial] ${offering.code} ${offering.title}`,
              dateIso,
              clock: PERIOD_CLOCKS[3],
              location,
              description: [
                `Tutorial Hours (Period 3 · 13:30–15:10) for ${effectiveWeekday}. Period 1 lecture.`,
                baseDesc,
              ].join('\n'),
            });
          }
        }
      }
    } else {
      // Standard weekly recurring events (for Year-2 estimated terms or if substitute-day expansion is unchecked)
      const untilStamp = calendar.endDate.replace(/-/g, '') + 'T235959Z';
      for (const item of enrolled) {
        const { offering, tutorialDay } = item;
        const divCode = resolveDivisionForMajor(
          offering,
          board.major as MajorArea,
          isJaistHuman
        );
        const divLabel = DIVISION_META[divCode].shortLabel;
        const location = offering.room
          ? `${offering.room} (JAIST Ishikawa Campus)`
          : 'JAIST Ishikawa Campus';
        const baseDesc = [
          `Course: ${offering.code} ${offering.title}`,
          `Division (${board.major}): ${divLabel} · ${offering.credits} cr`,
          `Professor: ${offering.instructors || 'TBA'}`,
          `Term ${activeSlot.term} (${activeSlot.calendarLabel})`,
          !isExact2026 ? 'Estimated Year-2 window — verify dates on JAIST academic calendar.' : null,
          offering.notes ? `Info: ${offering.notes}` : null,
        ]
          .filter(Boolean)
          .join('\n');

        for (const meeting of offering.meetings) {
          const firstDate = findFirstDateOnWeekday(calendar.startDate, meeting.day);
          const clock = parseClockForMeeting(meeting.period, meeting.note);
          pushEvent({
            uidSuffix: `${offering.code}-${meeting.day}-p${meeting.period}`,
            summary: `[${divLabel}] ${offering.code} ${offering.title}`,
            dateIso: firstDate,
            clock,
            location,
            description: baseDesc,
            rrule: `FREQ=WEEKLY;BYDAY=${WEEKDAY_TO_ICS_BYDAY[meeting.day]};UNTIL=${untilStamp}`,
          });
        }

        if (options.includeTutorials && tutorialDay) {
          const firstTutDate = findFirstDateOnWeekday(calendar.startDate, tutorialDay);
          pushEvent({
            uidSuffix: `${offering.code}-${tutorialDay}-tut`,
            summary: `[Tutorial] ${offering.code} ${offering.title}`,
            dateIso: firstTutDate,
            clock: PERIOD_CLOCKS[3],
            location,
            description: [
              `Tutorial Hours (Period 3 · 13:30–15:10) for ${tutorialDay}. Period 1 lecture.`,
              baseDesc,
            ].join('\n'),
            rrule: `FREQ=WEEKLY;BYDAY=${WEEKDAY_TO_ICS_BYDAY[tutorialDay]};UNTIL=${untilStamp}`,
          });
        }
      }
    }

    // Examination Term events (exact official dates from risyu-annai_2026_e.pdf p. 59)
    if (options.includeExams && isExact2026) {
      for (const item of enrolled) {
        const { offering } = item;
        const exam = getExamInfoForOffering(offering, activeSlot);
        if (!exam) continue;
        const divCode = resolveDivisionForMajor(
          offering,
          board.major as MajorArea,
          isJaistHuman
        );
        const divLabel = DIVISION_META[divCode].shortLabel;
        pushEvent({
          uidSuffix: `${offering.code}-exam`,
          summary: `[EXAM] ${offering.code} ${offering.title}`,
          dateIso: exam.date,
          clock: PERIOD_CLOCKS[exam.period],
          location: offering.room
            ? `${offering.room} (Check Gakumu / Notice Board)`
            : 'JAIST Ishikawa Campus (Check Notice Board)',
          description: [
            `Final Examination — Term ${activeSlot.term}`,
            `Course: ${offering.code} ${offering.title} (${divLabel})`,
            `Professor: ${offering.instructors || 'TBA'}`,
            'Verify room and whether final assessment is an exam or report in the syllabus.',
          ].join('\n'),
        });
      }
    }
  }

  lines.push('END:VCALENDAR');

  const folded = lines.map(foldIcsLine).join('\r\n') + '\r\n';
  const safeTerm = (activeSlot.term as TermId).toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const filename = `jaist-yr${activeSlot.yearNum}-term-${safeTerm}-schedule.ics`;

  return { icsContent: folded, eventCount, filename };
}

export function downloadTermIcs(icsContent: string, filename: string): void {
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
