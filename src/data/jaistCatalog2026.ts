import type { CourseOffering, IntakeCohort, PeriodNum, RoadmapTermSlot } from '../types/planner';

export const PERIOD_TIMES: Record<PeriodNum, { label: string; time: string; shortTime: string }> = {
  1: { label: 'Period 1', time: '09:00 – 10:40', shortTime: '09:00' },
  2: { label: 'Period 2', time: '10:50 – 12:30', shortTime: '10:50' },
  3: { label: 'Tutorial', time: '13:30 – 15:10', shortTime: '13:30' },
  4: { label: 'Period 4', time: '15:20 – 17:00', shortTime: '15:20' },
  5: { label: 'Period 5', time: '17:10 – 18:50', shortTime: '17:10' },
};

export function getRoadmapSlotsForIntake(intake: IntakeCohort): RoadmapTermSlot[] {
  if (intake === 'oct-2026') {
    return [
      {
        slotId: 'Y1-2-1',
        term: '2-1',
        yearNum: 1,
        calendarLabel: 'Oct 13 – Dec 2, 2026',
        monthBadge: "Oct – Dec '26",
        academicYearLabel: 'Year 1 · Sem 1',
        examDates: 'Dec 3 – Dec 7',
        registrationWindow: 'Oct 13 – Oct 26',
      },
      {
        slotId: 'Y1-2-2',
        term: '2-2',
        yearNum: 1,
        calendarLabel: 'Dec 9, 2026 – Feb 4, 2027',
        monthBadge: "Dec '26 – Feb '27",
        academicYearLabel: 'Year 1 · Sem 1',
        examDates: 'Feb 5, Feb 8',
        registrationWindow: 'Dec 9 – Dec 22',
      },
      {
        slotId: 'Y1-Winter',
        term: 'Winter',
        yearNum: 1,
        calendarLabel: 'Feb 9 – Mar 31, 2027',
        monthBadge: "Feb – Mar '27",
        academicYearLabel: 'Year 1 · Intensive',
      },
      {
        slotId: 'Y1-1-1',
        term: '1-1',
        yearNum: 1,
        calendarLabel: 'Apr 13 – Jun 4, 2027',
        monthBadge: "Apr – Jun '27",
        academicYearLabel: 'Year 1 · Sem 2',
        examDates: 'Jun 5 – Jun 9',
        registrationWindow: 'Apr 13 – Apr 24',
      },
      {
        slotId: 'Y1-1-2',
        term: '1-2',
        yearNum: 1,
        calendarLabel: 'Jun 12 – Jul 31, 2027',
        monthBadge: "Jun – Jul '27",
        academicYearLabel: 'Year 1 · Sem 2',
        examDates: 'Aug 3 – Aug 4',
        registrationWindow: 'Jun 12 – Jun 25',
      },
      {
        slotId: 'Y1-Summer',
        term: 'Summer',
        yearNum: 1,
        calendarLabel: 'Aug 5 – Sep 30, 2027',
        monthBadge: "Aug – Sep '27",
        academicYearLabel: 'Year 1 · Intensive (Proposal Gate: Sep 30)',
      },
      {
        slotId: 'Y2-2-1',
        term: '2-1',
        yearNum: 2,
        calendarLabel: 'Oct – Dec 2027',
        monthBadge: "Oct – Dec '27",
        academicYearLabel: 'Year 2 · Sem 3',
      },
      {
        slotId: 'Y2-2-2',
        term: '2-2',
        yearNum: 2,
        calendarLabel: 'Dec 2027 – Feb 2028',
        monthBadge: "Dec '27 – Feb '28",
        academicYearLabel: 'Year 2 · Sem 3',
      },
      {
        slotId: 'Y2-Winter',
        term: 'Winter',
        yearNum: 2,
        calendarLabel: 'Feb – Mar 2028',
        monthBadge: "Feb – Mar '28",
        academicYearLabel: 'Year 2 · Intensive',
      },
      {
        slotId: 'Y2-1-1',
        term: '1-1',
        yearNum: 2,
        calendarLabel: 'Apr – Jun 2028',
        monthBadge: "Apr – Jun '28",
        academicYearLabel: 'Year 2 · Sem 4',
      },
      {
        slotId: 'Y2-1-2',
        term: '1-2',
        yearNum: 2,
        calendarLabel: 'Jun – Jul 2028',
        monthBadge: "Jun – Jul '28",
        academicYearLabel: 'Year 2 · Sem 4 (Sep Graduation)',
      },
      {
        slotId: 'Y2-Research',
        term: 'Research',
        yearNum: 2,
        calendarLabel: 'Laboratory & Research Milestones',
        monthBadge: 'Year 1–2 Lab',
        academicYearLabel: 'Thesis & Minor Research',
      },
    ];
  }

  const startYr = intake === 'apr-2026' ? 2026 : 2027;
  const s1 = String(startYr).slice(2);
  const s2 = String(startYr + 1).slice(2);
  const s3 = String(startYr + 2).slice(2);

  return [
    {
      slotId: 'Y1-1-1',
      term: '1-1',
      yearNum: 1,
      calendarLabel: `Apr 13 – Jun 4, ${startYr}`,
      monthBadge: `Apr – Jun '${s1}`,
      academicYearLabel: 'Year 1 · Sem 1',
      examDates: 'Jun 5 – Jun 9',
      registrationWindow: 'Apr 13 – Apr 24',
    },
    {
      slotId: 'Y1-1-2',
      term: '1-2',
      yearNum: 1,
      calendarLabel: `Jun 12 – Jul 31, ${startYr}`,
      monthBadge: `Jun – Jul '${s1}`,
      academicYearLabel: 'Year 1 · Sem 1',
      examDates: 'Aug 3 – Aug 4',
      registrationWindow: 'Jun 12 – Jun 25',
    },
    {
      slotId: 'Y1-Summer',
      term: 'Summer',
      yearNum: 1,
      calendarLabel: `Aug 5 – Sep 30, ${startYr}`,
      monthBadge: `Aug – Sep '${s1}`,
      academicYearLabel: 'Year 1 · Intensive',
    },
    {
      slotId: 'Y1-2-1',
      term: '2-1',
      yearNum: 1,
      calendarLabel: `Oct 13 – Dec 2, ${startYr}`,
      monthBadge: `Oct – Dec '${s1}`,
      academicYearLabel: 'Year 1 · Sem 2',
      examDates: 'Dec 3 – Dec 7',
      registrationWindow: 'Oct 13 – Oct 26',
    },
    {
      slotId: 'Y1-2-2',
      term: '2-2',
      yearNum: 1,
      calendarLabel: `Dec 9, ${startYr} – Feb 4, ${startYr + 1}`,
      monthBadge: `Dec '${s1} – Feb '${s2}`,
      academicYearLabel: 'Year 1 · Sem 2',
      examDates: 'Feb 5, Feb 8',
      registrationWindow: 'Dec 9 – Dec 22',
    },
    {
      slotId: 'Y1-Winter',
      term: 'Winter',
      yearNum: 1,
      calendarLabel: `Feb 9 – Mar 31, ${startYr + 1}`,
      monthBadge: `Feb – Mar '${s2}`,
      academicYearLabel: 'Year 1 · Intensive (Proposal Gate: Mar 31)',
    },
    {
      slotId: 'Y2-1-1',
      term: '1-1',
      yearNum: 2,
      calendarLabel: `Apr – Jun ${startYr + 1}`,
      monthBadge: `Apr – Jun '${s2}`,
      academicYearLabel: 'Year 2 · Sem 3',
    },
    {
      slotId: 'Y2-1-2',
      term: '1-2',
      yearNum: 2,
      calendarLabel: `Jun – Jul ${startYr + 1}`,
      monthBadge: `Jun – Jul '${s2}`,
      academicYearLabel: 'Year 2 · Sem 3',
    },
    {
      slotId: 'Y2-Summer',
      term: 'Summer',
      yearNum: 2,
      calendarLabel: `Aug – Sep ${startYr + 1}`,
      monthBadge: `Aug – Sep '${s2}`,
      academicYearLabel: 'Year 2 · Intensive',
    },
    {
      slotId: 'Y2-2-1',
      term: '2-1',
      yearNum: 2,
      calendarLabel: `Oct – Dec ${startYr + 1}`,
      monthBadge: `Oct – Dec '${s2}`,
      academicYearLabel: 'Year 2 · Sem 4',
    },
    {
      slotId: 'Y2-2-2',
      term: '2-2',
      yearNum: 2,
      calendarLabel: `Dec ${startYr + 1} – Feb ${startYr + 2}`,
      monthBadge: `Dec '${s2} – Feb '${s3}`,
      academicYearLabel: 'Year 2 · Sem 4 (Mar Graduation)',
    },
    {
      slotId: 'Y2-Research',
      term: 'Research',
      yearNum: 2,
      calendarLabel: 'Laboratory & Research Milestones',
      monthBadge: 'Year 1–2 Lab',
      academicYearLabel: 'Thesis & Minor Research',
    },
  ];
}

export const JAIST_CATALOG_2026: CourseOffering[] = [
  {
    "id": "S201",
    "code": "S201",
    "baseCode": "S201",
    "title": "Science and Technology Thesis",
    "credits": 8,
    "language": "EJ",
    "term": "Research",
    "school": "Required",
    "masterDiv": {
      "KS": "ReqA",
      "IS": "ReqA",
      "MS": "ReqA"
    },
    "requiredRole": "S201",
    "instructors": "Supervisor",
    "room": "Laboratory",
    "meetings": [],
    "offeredIn2026": true,
    "notes": "Required Course A for Master's Thesis Project (8 credits, laboratory-based)."
  },
  {
    "id": "S202",
    "code": "S202",
    "baseCode": "S202",
    "title": "Science and Technology Project Report",
    "credits": 2,
    "language": "EJ",
    "term": "Research",
    "school": "Required",
    "masterDiv": {
      "KS": "ReqA",
      "IS": "ReqA",
      "MS": "ReqA"
    },
    "requiredRole": "S202",
    "instructors": "Supervisor",
    "room": "Laboratory",
    "meetings": [],
    "offeredIn2026": true,
    "notes": "Required Course A for Research Project track (2 credits)."
  },
  {
    "id": "S203",
    "code": "S203",
    "baseCode": "S203",
    "title": "Science and Technology Survey for Doctoral Research Plan",
    "credits": 2,
    "language": "EJ",
    "term": "Research",
    "school": "Required",
    "masterDiv": {
      "KS": "ReqA",
      "IS": "ReqA",
      "MS": "ReqA"
    },
    "requiredRole": "S203",
    "instructors": "Supervisor",
    "room": "Laboratory",
    "meetings": [],
    "offeredIn2026": true,
    "notes": "Required Course A for 5D Survey for Doctoral Research Plan track (2 credits)."
  },
  {
    "id": "S101-1-1",
    "code": "S101",
    "baseCode": "S101",
    "title": "Innovation Theory and Methodology for Social Competencies",
    "credits": 1,
    "language": "EJ",
    "term": "1-1",
    "school": "Required",
    "masterDiv": {
      "KS": "ReqB",
      "IS": "ReqB",
      "MS": "ReqB"
    },
    "requiredRole": "S101",
    "instructors": "Required lecture faculty",
    "room": "MS Hall / M1,2 / I1,2",
    "meetings": [
      {
        "day": "Fri",
        "period": 4,
        "note": "First 7 weeks"
      }
    ],
    "offeredIn2026": true,
    "notes": "Required Course B (1 credit). Simultaneously offered in English and Japanese; S102 follows in same Friday afternoon slot after 7 meetings."
  },
  {
    "id": "S101-2-1",
    "code": "S101",
    "baseCode": "S101",
    "title": "Innovation Theory and Methodology for Social Competencies",
    "credits": 1,
    "language": "EJ",
    "term": "2-1",
    "school": "Required",
    "masterDiv": {
      "KS": "ReqB",
      "IS": "ReqB",
      "MS": "ReqB"
    },
    "requiredRole": "S101",
    "instructors": "Required lecture faculty",
    "room": "MS Hall / M1,2",
    "meetings": [
      {
        "day": "Fri",
        "period": 4,
        "note": "First 7 weeks"
      }
    ],
    "offeredIn2026": true,
    "notes": "Required Course B (1 credit) for October enrollees. Simultaneously offered in English and Japanese."
  },
  {
    "id": "S102-1-1",
    "code": "S102",
    "baseCode": "S102",
    "title": "Innovation Theory and Methodology for Creativity",
    "credits": 1,
    "language": "EJ",
    "term": "1-1",
    "school": "Required",
    "masterDiv": {
      "KS": "ReqB",
      "IS": "ReqB",
      "MS": "ReqB"
    },
    "requiredRole": "S102",
    "instructors": "Required lecture faculty",
    "room": "MS Hall / M1,2 / I1,2",
    "meetings": [
      {
        "day": "Fri",
        "period": 5,
        "note": "Follows S101 (weeks 4–8)"
      }
    ],
    "offeredIn2026": true,
    "notes": "Required Course B (1 credit). Follows S101 on Fridays (Periods 4–5) in the second half of Term 1-1."
  },
  {
    "id": "S102-2-1",
    "code": "S102",
    "baseCode": "S102",
    "title": "Innovation Theory and Methodology for Creativity",
    "credits": 1,
    "language": "EJ",
    "term": "2-1",
    "school": "Required",
    "masterDiv": {
      "KS": "ReqB",
      "IS": "ReqB",
      "MS": "ReqB"
    },
    "requiredRole": "S102",
    "instructors": "Required lecture faculty",
    "room": "MS Hall / M1,2",
    "meetings": [
      {
        "day": "Fri",
        "period": 5,
        "note": "Follows S101 (weeks 4–8)"
      }
    ],
    "offeredIn2026": true,
    "notes": "Required Course B (1 credit) for October enrollees. Follows S101 on Fridays in Term 2-1."
  },
  {
    "id": "S401",
    "code": "S401",
    "baseCode": "S401",
    "title": "Science and Technology Minor Research Project",
    "credits": 2,
    "language": "EJ",
    "term": "Research",
    "school": "Required",
    "masterDiv": {
      "KS": "ReqB",
      "IS": "ReqB",
      "MS": "ReqB"
    },
    "requiredRole": "S401",
    "instructors": "Advisor for Minor Research Project",
    "room": "Secondary Lab",
    "meetings": [],
    "offeredIn2026": true,
    "notes": "Required Course B choice (2 credits): complete either S401 Minor Research Project OR S402 Internship."
  },
  {
    "id": "S402",
    "code": "S402",
    "baseCode": "S402",
    "title": "Science and Technology Internship",
    "credits": 2,
    "language": "EJ",
    "term": "Research",
    "school": "Required",
    "masterDiv": {
      "KS": "ReqB",
      "IS": "ReqB",
      "MS": "ReqB"
    },
    "requiredRole": "S402",
    "instructors": "Advisor for Internship",
    "room": "Off-Campus / Partner Company",
    "meetings": [],
    "offeredIn2026": true,
    "notes": "Required Course B choice (2 credits): complete either S402 Internship OR S401 Minor Research Project."
  },
  {
    "id": "K211E-1-1",
    "code": "K211E",
    "baseCode": "K211",
    "title": "Methodology for the Social Sciences",
    "credits": 2,
    "language": "E",
    "term": "1-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "KIM",
    "room": "K1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K470-1-1",
    "code": "K470",
    "baseCode": "K470",
    "title": "Introduction to Knowledge Creation",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "YUIZONO",
    "room": "KS Lecture Hall",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I211E-1-1",
    "code": "I211E",
    "baseCode": "I211",
    "title": "Mathematical Logic",
    "credits": 2,
    "language": "E",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "HIROKAWA",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I235-1-1",
    "code": "I235",
    "baseCode": "I235",
    "title": "Game Informatics",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "IKEDA K · IIDA · HSUEH",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I483-1-1",
    "code": "I483",
    "baseCode": "I483",
    "title": "Smart Embedded System Development",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "SIOUTIS",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M245-1-1",
    "code": "M245",
    "baseCode": "M245",
    "title": "Mathematics for Condensed Matter Science and Technology",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "AN",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M285E-1-1",
    "code": "M285E",
    "baseCode": "M285",
    "title": "Bioscience and Biotechnology",
    "credits": 2,
    "language": "E",
    "term": "1-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "YAMAGUCHI T · HAMADA · FUJIMOTO · TSUTSUI · HOHSAKA",
    "room": "M3 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K228-1-1",
    "code": "K228",
    "baseCode": "K228",
    "title": "Introduction to Knowledge Science",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "HASHIMOTO · DAM",
    "room": "KS Lecture Hall",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I112-1-1",
    "code": "I112",
    "baseCode": "I112",
    "title": "Fundamentals of Computer Systems and AI",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "Intr",
      "MS": "GLA"
    },
    "instructors": "HONGO · TOMITA · UDA",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I120-1-1",
    "code": "I120",
    "baseCode": "I120",
    "title": "Fundamentals of Logic and Mathematics",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "Intr",
      "MS": "GLA"
    },
    "instructors": "ISHII",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I232E-1-1",
    "code": "I232E",
    "baseCode": "I232",
    "title": "Information Theory",
    "credits": 2,
    "language": "E",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "KURKOSKI",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M213-1-1",
    "code": "M213",
    "baseCode": "M213",
    "title": "Electromagnetic Theory",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "TAKAMURA YUKIKO",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M221-1-1",
    "code": "M221",
    "baseCode": "M221",
    "title": "Organic Chemistry",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "MATSUMI",
    "room": "MS Hall",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M273EJ-1-1",
    "code": "M273EJ",
    "baseCode": "M273",
    "title": "Mechatronics",
    "credits": 2,
    "language": "EJ",
    "term": "1-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "Bsc"
    },
    "instructors": "HO · NGUYEN(NHAN)",
    "room": "M4 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true,
    "notes": "Counts as Basic (Bsc) for both IS and MS Master's students."
  },
  {
    "id": "K471-1-1",
    "code": "K471",
    "baseCode": "K471",
    "title": "Media Creation",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "MIYATA · XIE",
    "room": "KS Lecture Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K473-1-1",
    "code": "K473",
    "baseCode": "K473",
    "title": "Management of Innovation",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "SHIMADA",
    "room": "K1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K506EJ-1-1",
    "code": "K506EJ",
    "baseCode": "K506",
    "title": "Philosophy of ASI and AI Safety",
    "credits": 2,
    "language": "EJ",
    "term": "1-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "MIZUMOTO",
    "room": "K3,4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "I114-1-1",
    "code": "I114",
    "baseCode": "I114",
    "title": "Fundamental Mathematics for Information Science",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "Intr",
      "MS": "GLA"
    },
    "instructors": "TOMITA · KAMATA",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I223E-1-1",
    "code": "I223E",
    "baseCode": "I223",
    "title": "Natural Language Processing",
    "credits": 2,
    "language": "E",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "SHIRAI",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I233-1-1",
    "code": "I233",
    "baseCode": "I233",
    "title": "Operating Systems",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "UDA",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M113-1-1",
    "code": "M113",
    "baseCode": "M113",
    "title": "Introduction to Bioscience",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "GLA",
      "MS": "Intr"
    },
    "instructors": "HOHSAKA · OHKI · TAKAMURA YUZURU · HIRATSUKA · HAMADA · TSUTSUI · YAMAGUCHI T",
    "room": "MS Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M211-1-1",
    "code": "M211",
    "baseCode": "M211",
    "title": "Quantum Mechanics",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "MURATA",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K114-1-1",
    "code": "K114",
    "baseCode": "K114",
    "title": "Introduction to Social Research Methods",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "NAKAWAKE",
    "room": "KS Lecture Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I111-1-1",
    "code": "I111",
    "baseCode": "I111",
    "title": "Algorithms and Data Structures",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "Intr",
      "MS": "GLA"
    },
    "instructors": "IKEDA K · HSUEH",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I119-1-1",
    "code": "I119",
    "baseCode": "I119",
    "title": "Statistics for Data Analytics",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "Intr",
      "MS": "Intr"
    },
    "instructors": "KIDANI",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true,
    "coCreationAI": true,
    "jaistHuman": {
      "level": "D",
      "category": "Common-Recommended"
    }
  },
  {
    "id": "I212-1-1",
    "code": "I212",
    "baseCode": "I212",
    "title": "Analysis for Information Science",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "YOSHITAKA",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M111-1-1",
    "code": "M111",
    "baseCode": "M111",
    "title": "Introduction to Physics",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "GLA",
      "MS": "Intr"
    },
    "instructors": "OSHIMA",
    "room": "MS Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M212-1-1",
    "code": "M212",
    "baseCode": "M212",
    "title": "Statistical Mechanics",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "KOYANO",
    "room": "M4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M617E-1-1",
    "code": "M617E",
    "baseCode": "M617",
    "title": "Molecular and Functionality Design of Polymers",
    "credits": 2,
    "language": "E",
    "term": "1-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "OKEYOSHI · YAMAGUCHI M",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "K125-1-1",
    "code": "K125",
    "baseCode": "K125",
    "title": "Introduction to Systems Development for Knowledge Science Experiment / Survey",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "IJUIN",
    "room": "KS Lecture Hall",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K211-1-1",
    "code": "K211",
    "baseCode": "K211",
    "title": "Methodology for the Social Sciences",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "NISHIMURA T · YUIZONO",
    "room": "KS Bldg I-II (4F) Collab",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I115-1-1",
    "code": "I115",
    "baseCode": "I115",
    "title": "Digital Logic and Computer Design",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "Intr",
      "MS": "GLA"
    },
    "instructors": "INOGUCHI · TAKANO",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I225E-1-1",
    "code": "I225E",
    "baseCode": "I225",
    "title": "Statistical Signal Processing",
    "credits": 2,
    "language": "E",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "MAWALIM",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I237-1-1",
    "code": "I237",
    "baseCode": "I237",
    "title": "Formal Languages and Automata",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "TAKAGI TSUBASA",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M112-1-1",
    "code": "M112",
    "baseCode": "M112",
    "title": "Introduction to Chemistry",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "GLA",
      "MS": "Intr"
    },
    "instructors": "TANIIKE · NISHIDA · WADA",
    "room": "MS Hall",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M251-1-1",
    "code": "M251",
    "baseCode": "M251",
    "title": "Chemistry of Catalyst and Catalysis",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "NISHIMURA S",
    "room": "M3 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I486S-1-1",
    "code": "I486S",
    "baseCode": "I486S",
    "title": "Multi-Party Computation",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "spansTerm": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "FUJISAKI E",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Mon",
        "period": 5
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true,
    "notes": "Spans Terms 1-1 & 1-2 (Monday 5th period across both terms)."
  },
  {
    "id": "M231-1-1",
    "code": "M231",
    "baseCode": "M231",
    "title": "Bioorganic Chemistry",
    "credits": 2,
    "language": "J",
    "term": "1-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "HOHSAKA · FUJIMOTO",
    "room": "MS Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 4
      },
      {
        "day": "Thu",
        "period": 4
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I494-1-1",
    "code": "I494",
    "baseCode": "I494",
    "title": "Data Science Practical Exercise I",
    "credits": 1,
    "language": "J",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": null,
      "IS": "Tech",
      "MS": null
    },
    "instructors": "INOUE",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 4
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "M",
      "category": "Common-DataPrac",
      "restrictedToTrack": true
    },
    "notes": "1 credit. Restricted to JAIST×Human course students."
  },
  {
    "id": "K121-1-2",
    "code": "K121",
    "baseCode": "K121",
    "title": "Introduction to Cognitive Science",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "HIDAKA",
    "room": "K1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I241EJ-1-2",
    "code": "I241EJ",
    "baseCode": "I241",
    "title": "Cybersecurity",
    "credits": 2,
    "language": "EJ",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "UDA · BEURAN",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "M",
      "category": "Field",
      "field": "Cybersecurity",
      "kind": "Lecture"
    }
  },
  {
    "id": "I496-1-2",
    "code": "I496",
    "baseCode": "I496",
    "title": "Human AI Interaction I",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "OKADA · XIE · JI",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "M",
      "category": "Field",
      "field": "Interaction",
      "kind": "Lecture"
    }
  },
  {
    "id": "I645E-1-2",
    "code": "I645E",
    "baseCode": "I645",
    "title": "Human Perceptual Systems and its Models",
    "credits": 2,
    "language": "E",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "UNOKI",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true,
    "jaistHuman": {
      "level": "D",
      "category": "Field",
      "field": "Human",
      "kind": "Lecture"
    }
  },
  {
    "id": "M224-1-2",
    "code": "M224",
    "baseCode": "M224",
    "title": "Inorganic Materials Chemistry",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "MAENOSONO",
    "room": "M3 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M274-1-2",
    "code": "M274",
    "baseCode": "M274",
    "title": "Mechanics of Materials",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "Bsc"
    },
    "instructors": "JI",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "notes": "Counts as Technical (Tech) for IS & KS, Basic (Bsc) for MS."
  },
  {
    "id": "K507-1-2",
    "code": "K507",
    "baseCode": "K507",
    "title": "Cultural Evolution Theory and Social Data Science",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "NAKAWAKE",
    "room": "KS Lecture Hall",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I238-1-2",
    "code": "I238",
    "baseCode": "I238",
    "title": "Computation Theory",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "UEHARA",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I649E-1-2",
    "code": "I649E",
    "baseCode": "I649",
    "title": "Advanced Wireless Networks",
    "credits": 2,
    "language": "E",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "LIM · HE",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "M222-1-2",
    "code": "M222",
    "baseCode": "M222",
    "title": "Computational Material Design",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "TANIIKE · DAM · MIZUKAMI",
    "room": "M4 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M423-1-2",
    "code": "M423",
    "baseCode": "M423",
    "title": "Functional Protein Device",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "HIRATSUKA",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K469-1-2",
    "code": "K469",
    "baseCode": "K469",
    "title": "Knowledge Creation Support Media",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "NISHIMOTO",
    "room": "K3,4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K487-1-2",
    "code": "K487",
    "baseCode": "K487",
    "title": "Network Science",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "HAYASHI",
    "room": "K1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I116-1-2",
    "code": "I116",
    "baseCode": "I116",
    "title": "Fundamentals of Programming",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "Intr",
      "MS": "Intr"
    },
    "instructors": "OGATA · DO",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "M",
      "category": "Common-Recommended"
    }
  },
  {
    "id": "I213-1-2",
    "code": "I213",
    "baseCode": "I213",
    "title": "Discrete Signal Processing",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "ASANO",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I239-1-2",
    "code": "I239",
    "baseCode": "I239",
    "title": "Machine Learning",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "OKADA · HASEGAWA",
    "room": "MS Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "M",
      "category": "Field",
      "field": "AI",
      "kind": "Lecture"
    }
  },
  {
    "id": "M262-1-2",
    "code": "M262",
    "baseCode": "M262",
    "title": "Biomaterial Sensing",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "TAKAMURA YUZURU",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M421-1-2",
    "code": "M421",
    "baseCode": "M421",
    "title": "Electronics",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "SUZUKI T",
    "room": "M4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K214-1-2",
    "code": "K214",
    "baseCode": "K214",
    "title": "Methodology for Knowledge Media",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "SATO",
    "room": "KS Lecture Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K236EJ-1-2",
    "code": "K236EJ",
    "baseCode": "K236",
    "title": "Basis of Data-Driven AI",
    "credits": 2,
    "language": "EJ",
    "term": "1-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "Intr"
    },
    "instructors": "DAM · GOKON",
    "room": "MS Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true,
    "coCreationAI": true
  },
  {
    "id": "I217-1-2",
    "code": "I217",
    "baseCode": "I217",
    "title": "Functional Programming",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "OGATA · DO",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I218-1-2",
    "code": "I218",
    "baseCode": "I218",
    "title": "Computer Architecture",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "INOGUCHI",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I219-1-2",
    "code": "I219",
    "baseCode": "I219",
    "title": "Software Design Methodology",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "AOKI T · ISHII",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M243-1-2",
    "code": "M243",
    "baseCode": "M243",
    "title": "Solid State Physics I",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "UEDA",
    "room": "M4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M254-1-2",
    "code": "M254",
    "baseCode": "M254",
    "title": "Polymer Chemistry I",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "MATSUMURA · OKEYOSHI · TAOKA",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M622E-1-2",
    "code": "M622E",
    "baseCode": "M622",
    "title": "Advanced Biomolecular Science",
    "credits": 2,
    "language": "E",
    "term": "1-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "OHKI · YAMAGUCHI T",
    "room": "M3 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "K504-1-2",
    "code": "K504",
    "baseCode": "K504",
    "title": "Science, Technology and Public Relations / Science Communication",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "KOIZUMI · NISHIMURA T · IJUIN",
    "room": "KS Lecture Hall",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I226-1-2",
    "code": "I226",
    "baseCode": "I226",
    "title": "Computer Networks",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "TAN",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I471-1-2",
    "code": "I471",
    "baseCode": "I471",
    "title": "Study on Practical Architectures for IoT Systems",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "SUZUKI M",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "I660E-1-2",
    "code": "I660E",
    "baseCode": "I660",
    "title": "Advanced Natural Language Processing",
    "credits": 2,
    "language": "E",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "KERTKEIDKACHORN",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "I493-1-2",
    "code": "I493",
    "baseCode": "I493",
    "title": "Research Ethics for AI/Humans I",
    "credits": 1,
    "language": "J",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "HASEGAWA",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 4
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "M",
      "category": "Common-Ethics"
    }
  },
  {
    "id": "M232-1-2",
    "code": "M232",
    "baseCode": "M232",
    "title": "Biophysics and Biophysical Chemistry",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "HAMADA",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 4
      },
      {
        "day": "Thu",
        "period": 4
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K243-1-2",
    "code": "K243",
    "baseCode": "K243",
    "title": "Media Design Workshop",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "MIYATA · KANAI · SATO · NISHIMOTO",
    "room": "KS Bldg I-II (4F) Collab 1",
    "meetings": [
      {
        "day": "Wed",
        "period": 4
      },
      {
        "day": "Wed",
        "period": 5
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I495-1-2",
    "code": "I495",
    "baseCode": "I495",
    "title": "Machine Learning Laboratory I",
    "credits": 1,
    "language": "J",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": null,
      "IS": "Tech",
      "MS": null
    },
    "instructors": "SHIRAI",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 4
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "M",
      "category": "Field",
      "field": "AI",
      "kind": "Practice",
      "restrictedToTrack": true
    },
    "notes": "1 credit. Restricted to JAIST×Human course students."
  },
  {
    "id": "I465S-1-2",
    "code": "I465S",
    "baseCode": "I465S",
    "title": "Literacy in Information Security Management",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "spansTerm": "Summer",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "FUJISAKI E · BEURAN · TAKAGI · KANNO · OMOTE · IZU",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Wed",
        "period": 4
      },
      {
        "day": "Fri",
        "period": 4
      }
    ],
    "intensiveDates": "+ Aug 5 (Wed) Prd 1–4",
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "D",
      "category": "Field",
      "field": "Cybersecurity",
      "kind": "Practice"
    },
    "notes": "Spans Term 1-2 (Wed & Fri 4th period) + Summer session (Aug 5). Open to general students as well."
  },
  {
    "id": "L228-Summer",
    "code": "L228",
    "baseCode": "L228",
    "title": "Generative AI",
    "credits": 2,
    "language": "J",
    "term": "Summer",
    "school": "Individual",
    "masterDiv": {
      "KS": "GE",
      "IS": "GE",
      "MS": "GE"
    },
    "instructors": "IMAI",
    "room": "IS Lecture Hall",
    "meetings": [],
    "intensiveDates": "Sep 14–16 (Prd 1–5)",
    "offeredIn2026": true,
    "notes": "Global Education (GE) course — up to 2 GE credits count toward Master's completion."
  },
  {
    "id": "L221-Summer",
    "code": "L221",
    "baseCode": "L221",
    "title": "Ethical Issues in Science",
    "credits": 2,
    "language": "J",
    "term": "Summer",
    "school": "Individual",
    "masterDiv": {
      "KS": "GLA",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "HIGASHIJIMA",
    "room": "I3,4 Room / Online",
    "meetings": [],
    "intensiveDates": "Aug 6, 7, 10 (Prd 1–5)",
    "offeredIn2026": true,
    "notes": "Max 30 students; English version L221E offered in Winter Intensive."
  },
  {
    "id": "K245-Summer",
    "code": "K245",
    "baseCode": "K245",
    "title": "Knowledge Science and AI",
    "credits": 2,
    "language": "J",
    "term": "Summer",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "YUIZONO",
    "room": "K1,2 Room",
    "meetings": [],
    "intensiveDates": "Aug 18–21, 24",
    "offeredIn2026": true
  },
  {
    "id": "K492-Summer",
    "code": "K492",
    "baseCode": "K492",
    "title": "Entrepreneurship and Innovation",
    "credits": 2,
    "language": "J",
    "term": "Summer",
    "school": "KS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "NAKADA · SAKO",
    "room": "JAIST Innovation Plaza 1F",
    "meetings": [],
    "intensiveDates": "Sep 7–11",
    "offeredIn2026": true
  },
  {
    "id": "I473-Summer",
    "code": "I473",
    "baseCode": "I473",
    "title": "Hardware/Software Codesign",
    "credits": 2,
    "language": "J",
    "term": "Summer",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "WAKABAYASHI",
    "room": "IS Lecture Hall",
    "meetings": [],
    "intensiveDates": "Sep 7–10",
    "offeredIn2026": true
  },
  {
    "id": "I666E-Summer",
    "code": "I666E",
    "baseCode": "I666",
    "title": "Perceptual Experiment and Exercise II",
    "credits": 1,
    "language": "E",
    "term": "Summer",
    "school": "IS",
    "masterDiv": {
      "KS": null,
      "IS": "Tech",
      "MS": null
    },
    "instructors": "UNOKI · HASEGAWA",
    "room": "K-24 / I-94f / I3,4 Room",
    "meetings": [],
    "intensiveDates": "Aug 24–26",
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "D",
      "category": "Field",
      "field": "Human",
      "kind": "Practice",
      "restrictedToTrack": true
    },
    "notes": "1 credit. Restricted to JAIST×Human course students."
  },
  {
    "id": "M225-Summer",
    "code": "M225",
    "baseCode": "M225",
    "title": "Instrumental Analytical Chemistry",
    "credits": 2,
    "language": "J",
    "term": "Summer",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "NAGAO Y · GOTOH · ASO · AOKI K",
    "room": "M1,2 Room",
    "meetings": [],
    "intensiveDates": "Aug 18–21",
    "offeredIn2026": true
  },
  {
    "id": "M431-Summer",
    "code": "M431",
    "baseCode": "M431",
    "title": "Evaluation of Properties of Materials",
    "credits": 2,
    "language": "J",
    "term": "Summer",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "KURISAWA · TAKAHASHI · NAGAO H · KAWAGUCHI",
    "room": "M1,2 Room",
    "meetings": [],
    "intensiveDates": "Aug 24–27",
    "offeredIn2026": true
  },
  {
    "id": "M432E-Summer",
    "code": "M432E",
    "baseCode": "M432",
    "title": "Evaluation of Functions of Materials",
    "credits": 2,
    "language": "E",
    "term": "Summer",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "MATSUMURA · EBITANI · IWAMOTO",
    "room": "MS Hall",
    "meetings": [],
    "intensiveDates": "Aug 24–27",
    "offeredIn2026": true
  },
  {
    "id": "M619E-Summer",
    "code": "M619E",
    "baseCode": "M619",
    "title": "Materials Morphology",
    "credits": 2,
    "language": "E",
    "term": "Summer",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "MATSUMI · TANIIKE · MANTRIPRAGADA · KABEER",
    "room": "MS Hall",
    "meetings": [],
    "intensiveDates": "Sep 14–18",
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "K502-2-1",
    "code": "K502",
    "baseCode": "K502",
    "title": "Biological and Resource Management",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "YOSHIOKA",
    "room": "KS Lecture Hall",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I111E-2-1",
    "code": "I111E",
    "baseCode": "I111",
    "title": "Algorithms and Data Structures",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "Intr",
      "MS": "GLA"
    },
    "instructors": "SCHWARTZMAN",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I237E-2-1",
    "code": "I237E",
    "baseCode": "I237",
    "title": "Formal Languages and Automata",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "TOMITA",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I437E-2-1",
    "code": "I437E",
    "baseCode": "I437",
    "title": "Coding Theory",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "KURKOSKI",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I467-2-1",
    "code": "I467",
    "baseCode": "I467",
    "title": "Processor Design Laboratory",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "TANAKA · TAKANO",
    "room": "M3 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "M413E-2-1",
    "code": "M413E",
    "baseCode": "M413",
    "title": "Functional Nanomaterials",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "NAGAO Y · CHUNG · MAENOSONO",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M414EJ-2-1",
    "code": "M414EJ",
    "baseCode": "M414",
    "title": "Device Physics",
    "credits": 2,
    "language": "EJ",
    "term": "2-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "OHDAIRA",
    "room": "M4 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K228E-2-1",
    "code": "K228E",
    "baseCode": "K228",
    "title": "Introduction to Knowledge Science",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "HASHIMOTO · DAM · HUYNH · NGUYEN(TOAN)",
    "room": "KS Lecture Hall",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I232-2-1",
    "code": "I232",
    "baseCode": "I232",
    "title": "Information Theory",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "FUJISAKI H",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I481-2-1",
    "code": "I481",
    "baseCode": "I481",
    "title": "Software Development Laboratory for Highly Dependable Embedded Systems",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "SUZUKI M",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I664E-2-1",
    "code": "I664E",
    "baseCode": "I664",
    "title": "Human AI Interaction II",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "OKADA · XIE · JI",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "D",
      "category": "Field",
      "field": "Interaction",
      "kind": "Lecture"
    }
  },
  {
    "id": "M281E-2-1",
    "code": "M281E",
    "baseCode": "M281",
    "title": "Solid State Physics and its Application to Electronics I",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "MURATA · AN · UEDA",
    "room": "M3 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M415-2-1",
    "code": "M415",
    "baseCode": "M415",
    "title": "Medical Biomaterials",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "KURISAWA",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K417EJ-2-1",
    "code": "K417EJ",
    "baseCode": "K417",
    "title": "Co-Creation with Data-Driven AI",
    "credits": 2,
    "language": "EJ",
    "term": "2-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "Intr"
    },
    "instructors": "DAM · GOKON",
    "room": "K3,4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "coCreationAI": true
  },
  {
    "id": "K479-2-1",
    "code": "K479",
    "baseCode": "K479",
    "title": "Service Management",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "SHIRAHADA",
    "room": "KS Lecture Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I211-2-1",
    "code": "I211",
    "baseCode": "I211",
    "title": "Mathematical Logic",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "TAKAGI TSUBASA",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I223-2-1",
    "code": "I223",
    "baseCode": "I223",
    "title": "Natural Language Processing",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "INOUE",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I238E-2-1",
    "code": "I238E",
    "baseCode": "I238",
    "title": "Computation Theory",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "SCHWARTZMAN",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M261-2-1",
    "code": "M261",
    "baseCode": "M261",
    "title": "Functional Biomolecules",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "TSUTSUI",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M420-2-1",
    "code": "M420",
    "baseCode": "M420",
    "title": "Solid State Physics II",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "AKABORI",
    "room": "M4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M425E-2-1",
    "code": "M425E",
    "baseCode": "M425",
    "title": "Analytical Mechanics",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "Bsc"
    },
    "instructors": "HO",
    "room": "M3 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "notes": "Counts as Technical (Tech) for IS & KS, Basic (Bsc) for MS."
  },
  {
    "id": "K213-2-1",
    "code": "K213",
    "baseCode": "K213",
    "title": "Methodology for Systems Science",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "GOKON · YOSHIOKA",
    "room": "K3,4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K238E-2-1",
    "code": "K238E",
    "baseCode": "K238",
    "title": "Introduction to Experimental Philosophy",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "MIZUMOTO",
    "room": "K1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "I217E-2-1",
    "code": "I217E",
    "baseCode": "I217",
    "title": "Functional Programming",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "OGATA · DO",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I225-2-1",
    "code": "I225",
    "baseCode": "I225",
    "title": "Statistical Signal Processing",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "HONGO",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I443-2-1",
    "code": "I443",
    "baseCode": "I443",
    "title": "Foundation of Software Verification",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "AOKI T",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "M223-2-1",
    "code": "M223",
    "baseCode": "M223",
    "title": "Properties of Organic Materials",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "NAGAO Y · GOTOH · AOKI K",
    "room": "M4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M612E-2-1",
    "code": "M612E",
    "baseCode": "M612",
    "title": "Optical Properties of Solids",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "UEDA · MURATA · KOYANO",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "K114E-2-1",
    "code": "K114E",
    "baseCode": "K114",
    "title": "Introduction to Social Research Methods",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "JAVED",
    "room": "K3,4 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K632E-2-1",
    "code": "K632E",
    "baseCode": "K632",
    "title": "Risk Management Theory",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "LAM",
    "room": "KS Bldg I-II (4F) Collab 1",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "notes": "Moved from Term 1-2 to Term 2-1 per official 2026 timetable revision."
  },
  {
    "id": "I116E-2-1",
    "code": "I116E",
    "baseCode": "I116",
    "title": "Fundamentals of Programming",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "Intr",
      "MS": "Intr"
    },
    "instructors": "CHONG · NGUYEN(NHAN)",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "M",
      "category": "Common-Recommended"
    }
  },
  {
    "id": "I226E-2-1",
    "code": "I226E",
    "baseCode": "I226",
    "title": "Computer Networks",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "LIM",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I489-2-1",
    "code": "I489",
    "baseCode": "I489",
    "title": "Advanced Lectures on Public-Key Cryptography",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "FUJISAKI E",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "D",
      "category": "Field",
      "field": "Cybersecurity",
      "kind": "Lecture"
    }
  },
  {
    "id": "M111E-2-1",
    "code": "M111E",
    "baseCode": "M111",
    "title": "Introduction to Physics",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Intr",
      "IS": "GLA",
      "MS": "Intr"
    },
    "instructors": "MIZUTANI",
    "room": "M3 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M424-2-1",
    "code": "M424",
    "baseCode": "M424",
    "title": "Polymer Chemistry II",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "MATSUMURA · YAMAGUCHI M",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M231-2-1",
    "code": "M231",
    "baseCode": "M231",
    "title": "Bioorganic Chemistry",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "HOHSAKA · FUJIMOTO",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 4
      },
      {
        "day": "Thu",
        "period": 4
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K244-2-1",
    "code": "K244",
    "baseCode": "K244",
    "title": "Media Design Practice",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "SATO · KANAI · MIYATA · XIE",
    "room": "KS Bldg I-II (4F) Collab 1",
    "meetings": [
      {
        "day": "Wed",
        "period": 4
      },
      {
        "day": "Wed",
        "period": 5
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I665E-2-1",
    "code": "I665E",
    "baseCode": "I665",
    "title": "Human AI Interaction Exercise II",
    "credits": 1,
    "language": "E",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": null,
      "IS": "Tech",
      "MS": null
    },
    "instructors": "OKADA · XIE · JI",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 4
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "D",
      "category": "Field",
      "field": "Interaction",
      "kind": "Practice",
      "restrictedToTrack": true
    },
    "notes": "1 credit. Restricted to JAIST×Human course students."
  },
  {
    "id": "I661E-2-1",
    "code": "I661E",
    "baseCode": "I661",
    "title": "Research Ethics for AI/Humans II",
    "credits": 1,
    "language": "E",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "MORI",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Thu",
        "period": 4
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "D",
      "category": "Common-Ethics"
    }
  },
  {
    "id": "I466-2-1",
    "code": "I466",
    "baseCode": "I466",
    "title": "Introduction to International Standardization",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "spansTerm": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "SHIMADA",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Fri",
        "period": 5
      }
    ],
    "offeredIn2026": true,
    "notes": "Spans Terms 2-1 & 2-2 (Friday 5th period across both terms)."
  },
  {
    "id": "I466S-2-1",
    "code": "I466S",
    "baseCode": "I466S",
    "title": "Advanced Information Security Theory and Application",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "spansTerm": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "MIYAJI · TARUTANI · OKUMURA",
    "room": "Remote Delivery",
    "meetings": [
      {
        "day": "Wed",
        "period": 5,
        "note": "18:00–19:40"
      }
    ],
    "offeredIn2026": true,
    "notes": "Spans Terms 2-1 & 2-2 (Wednesdays 18:00–19:40 via remote delivery)."
  },
  {
    "id": "N001-2-1",
    "code": "N001",
    "baseCode": "N001",
    "title": "Fabrication of Nano-Devices with Training Course",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "Nano",
    "masterDiv": {
      "KS": "Intr",
      "IS": "GLA",
      "MS": "Intr"
    },
    "instructors": "AKABORI · SUZUKI T",
    "room": "M3 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 4
      },
      {
        "day": "Mon",
        "period": 5
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "N002-2-1",
    "code": "N002",
    "baseCode": "N002",
    "title": "Study on Nanobiotechnology with Training Course",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "Nano",
    "masterDiv": {
      "KS": "Intr",
      "IS": "GLA",
      "MS": "Intr"
    },
    "instructors": "HOHSAKA · TAKAMURA YUZURU · HIROSE",
    "room": "M4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 4
      },
      {
        "day": "Tue",
        "period": 5
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "N003-2-1",
    "code": "N003",
    "baseCode": "N003",
    "title": "Analysis of Nano-Materials with Training Course",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "Nano",
    "masterDiv": {
      "KS": "Intr",
      "IS": "GLA",
      "MS": "Intr"
    },
    "instructors": "OHKI · YAMAGUCHI M · YAMAGUCHI T",
    "room": "M3 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 4
      },
      {
        "day": "Wed",
        "period": 5
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "N004-2-1",
    "code": "N004",
    "baseCode": "N004",
    "title": "Structural Analysis of Solids on Nano-Scale with Training Course",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "Nano",
    "masterDiv": {
      "KS": "Intr",
      "IS": "GLA",
      "MS": "Intr"
    },
    "instructors": "MAENOSONO · GOTOH · AN · TAKAHASHI",
    "room": "M3 Room",
    "meetings": [
      {
        "day": "Thu",
        "period": 4
      },
      {
        "day": "Thu",
        "period": 5
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "N005-2-1",
    "code": "N005",
    "baseCode": "N005",
    "title": "Material Analysis with Training Course",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "Nano",
    "masterDiv": {
      "KS": "Intr",
      "IS": "GLA",
      "MS": "Intr"
    },
    "instructors": "OSHIMA · ASO · YAMAMOTO · OKEYOSHI",
    "room": "M3 Room",
    "meetings": [
      {
        "day": "Fri",
        "period": 4
      },
      {
        "day": "Fri",
        "period": 5
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K495E-2-2",
    "code": "K495E",
    "baseCode": "K495",
    "title": "Development of Knowledge Science",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "FUJINAMI",
    "room": "K1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I233E-2-2",
    "code": "I233E",
    "baseCode": "I233",
    "title": "Operating Systems",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "BEURAN",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I416-2-2",
    "code": "I416",
    "baseCode": "I416",
    "title": "Parallel Processing",
    "credits": 2,
    "language": "J",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "INOGUCHI",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "I470E-2-2",
    "code": "I470E",
    "baseCode": "I470",
    "title": "Theory of Advanced Algorithms",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "SCHWARTZMAN",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "M282E-2-2",
    "code": "M282E",
    "baseCode": "M282",
    "title": "New Materials Design and Synthesis",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "GOTOH · YAMAMOTO · CHUNG",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 1
      },
      {
        "day": "Wed",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K213E-2-2",
    "code": "K213E",
    "baseCode": "K213",
    "title": "Methodology for Systems Science",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "HUYNH · LAM",
    "room": "K1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I213E-2-2",
    "code": "I213E",
    "baseCode": "I213",
    "title": "Discrete Signal Processing",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "CHONG",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I450-2-2",
    "code": "I450",
    "baseCode": "I450",
    "title": "Network Design Laboratory",
    "credits": 2,
    "language": "J",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "LIM",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I482-2-2",
    "code": "I482",
    "baseCode": "I482",
    "title": "Software Process Design for Highly Dependable Embedded Systems",
    "credits": 2,
    "language": "J",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "SUZUKI M · AOKI T",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "M284E-2-2",
    "code": "M284E",
    "baseCode": "M284",
    "title": "Solid State Physics and its Application to Electronics II",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "OSHIMA · SUZUKI T · AN",
    "room": "M3 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 2
      },
      {
        "day": "Fri",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K214E-2-2",
    "code": "K214E",
    "baseCode": "K214",
    "title": "Methodology for Knowledge Media",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "KANAI",
    "room": "KS Lecture Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K505-2-2",
    "code": "K505",
    "baseCode": "K505",
    "title": "Methodology for Systems Dynamics",
    "credits": 2,
    "language": "J",
    "term": "2-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "YOSHIOKA · GOKON",
    "room": "K1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "I212E-2-2",
    "code": "I212E",
    "baseCode": "I212",
    "title": "Analysis for Information Science",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "UNOKI · KERTKEIDKACHORN · STEFANOV",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I235E-2-2",
    "code": "I235E",
    "baseCode": "I235",
    "title": "Game Informatics",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "IKEDA K · IIDA · HSUEH",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I659E-2-2",
    "code": "I659E",
    "baseCode": "I659",
    "title": "Legal Engineering",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "NGUYEN(LE) · TRAN(VU)",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 1
      },
      {
        "day": "Thu",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "K427E-2-2",
    "code": "K427E",
    "baseCode": "K427",
    "title": "Theory on Creative Process in Design",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "KOOHSARI",
    "room": "K3,4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "K619E-2-2",
    "code": "K619E",
    "baseCode": "K619",
    "title": "Advanced AI and Co-Creation",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "DAM · GOKON",
    "room": "K1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true,
    "coCreationAI": true
  },
  {
    "id": "I218E-2-2",
    "code": "I218E",
    "baseCode": "I218",
    "title": "Computer Architecture",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "TANAKA",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I219E-2-2",
    "code": "I219E",
    "baseCode": "I219",
    "title": "Software Design Methodology",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "AOKI T · ISHII",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I468-2-2",
    "code": "I468",
    "baseCode": "I468",
    "title": "Modeling of Dynamics",
    "credits": 2,
    "language": "J",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "Tech"
    },
    "instructors": "HONGO · ICHIBA",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Tue",
        "period": 2
      },
      {
        "day": "Thu",
        "period": 1
      }
    ],
    "offeredIn2026": true,
    "alternateYear": true,
    "notes": "Counts as Technical (Tech) across KS, IS, and MS."
  },
  {
    "id": "K414-2-2",
    "code": "K414",
    "baseCode": "K414",
    "title": "Complex Systems Analysis",
    "credits": 2,
    "language": "J",
    "term": "2-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "HASHIMOTO",
    "room": "K1,2 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "K501E-2-2",
    "code": "K501E",
    "baseCode": "K501",
    "title": "Advanced Topics on Creating Innovations",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "KIM",
    "room": "KS Lecture Hall",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I214E-2-2",
    "code": "I214E",
    "baseCode": "I214",
    "title": "System Optimization",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "KURKOSKI",
    "room": "I1,2 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I239E-2-2",
    "code": "I239E",
    "baseCode": "I239",
    "title": "Machine Learning",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "NGUYEN(LE) · KERTKEIDKACHORN · TRAN(VU)",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "M",
      "category": "Field",
      "field": "AI",
      "kind": "Lecture"
    }
  },
  {
    "id": "I498-2-2",
    "code": "I498",
    "baseCode": "I498",
    "title": "Human Perceptual Processing I",
    "credits": 2,
    "language": "J",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "HIDAKA · KIDANI",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "M",
      "category": "Field",
      "field": "Human",
      "kind": "Lecture"
    }
  },
  {
    "id": "M283E-2-2",
    "code": "M283E",
    "baseCode": "M283",
    "title": "Biofunction and Organization",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Bsc"
    },
    "instructors": "TAKAMURA YUZURU · KURISAWA · OHKI · HIRATSUKA · HIROSE",
    "room": "M1,2 Room",
    "meetings": [
      {
        "day": "Wed",
        "period": 1
      },
      {
        "day": "Fri",
        "period": 2
      }
    ],
    "offeredIn2026": true
  },
  {
    "id": "I662E-2-2",
    "code": "I662E",
    "baseCode": "I662",
    "title": "Data Science Practical Exercise II",
    "credits": 1,
    "language": "E",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": null,
      "IS": "Tech",
      "MS": null
    },
    "instructors": "KERTKEIDKACHORN",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Mon",
        "period": 4
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "D",
      "category": "Common-DataPrac",
      "restrictedToTrack": true
    },
    "notes": "1 credit. Restricted to JAIST×Human course students."
  },
  {
    "id": "I242EJ-2-2",
    "code": "I242EJ",
    "baseCode": "I242",
    "title": "Cybersecurity Training",
    "credits": 1,
    "language": "EJ",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": null,
      "IS": "Tech",
      "MS": null
    },
    "instructors": "BEURAN · UDA",
    "room": "IS Lecture Hall",
    "meetings": [
      {
        "day": "Thu",
        "period": 4
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "M",
      "category": "Field",
      "field": "Cybersecurity",
      "kind": "Practice",
      "restrictedToTrack": true
    },
    "notes": "1 credit. Restricted to JAIST×Human course students."
  },
  {
    "id": "I663E-2-2",
    "code": "I663E",
    "baseCode": "I663",
    "title": "Machine Learning Laboratory II",
    "credits": 1,
    "language": "E",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": null,
      "IS": "Tech",
      "MS": null
    },
    "instructors": "NGUYEN(LE) · TRAN(VU)",
    "room": "I3,4 Room",
    "meetings": [
      {
        "day": "Fri",
        "period": 4
      }
    ],
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "D",
      "category": "Field",
      "field": "AI",
      "kind": "Practice",
      "restrictedToTrack": true
    },
    "notes": "1 credit. Restricted to JAIST×Human course students."
  },
  {
    "id": "L221E-Winter",
    "code": "L221E",
    "baseCode": "L221",
    "title": "Ethical Issues in Science",
    "credits": 2,
    "language": "E",
    "term": "Winter",
    "school": "Individual",
    "masterDiv": {
      "KS": "GLA",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "HIGASHIJIMA",
    "room": "Ishikawa / Hybrid (TBA)",
    "meetings": [],
    "intensiveDates": "Feb – Mar Intensive",
    "offeredIn2026": true,
    "notes": "English offering of L221 (cannot earn credits for both L221 and L221E)."
  },
  {
    "id": "L229-Winter",
    "code": "L229",
    "baseCode": "L229",
    "title": "ELSI in the Digital Society",
    "credits": 1,
    "language": "J",
    "term": "Winter",
    "school": "Individual",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "NAGATA · AKETANI",
    "room": "Ishikawa (TBA)",
    "meetings": [],
    "intensiveDates": "Feb – Mar Intensive",
    "offeredIn2026": true,
    "notes": "1 credit intensive course."
  },
  {
    "id": "K422-Winter",
    "code": "K422",
    "baseCode": "K422",
    "title": "Intellectual Property Management",
    "credits": 2,
    "language": "J",
    "term": "Winter",
    "school": "KS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "SHIRASAKA",
    "room": "KS Lecture Hall (TBA)",
    "meetings": [],
    "intensiveDates": "Feb – Mar Intensive",
    "offeredIn2026": true
  },
  {
    "id": "K433-Winter",
    "code": "K433",
    "baseCode": "K433",
    "title": "Practical Theory of Technology Management Innovation",
    "credits": 2,
    "language": "J",
    "term": "Winter",
    "school": "KS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "NOMOTO",
    "room": "KS Lecture Hall (TBA)",
    "meetings": [],
    "intensiveDates": "Feb – Mar Intensive",
    "offeredIn2026": true
  },
  {
    "id": "M613E-Winter",
    "code": "M613E",
    "baseCode": "M613",
    "title": "Quantum Phenomena in Condensed Matter",
    "credits": 2,
    "language": "E",
    "term": "Winter",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "AKABORI · AN · ABE",
    "room": "MS Hall (TBA)",
    "meetings": [],
    "intensiveDates": "Feb – Mar Intensive",
    "offeredIn2026": true,
    "alternateYear": true
  },
  {
    "id": "I497-Winter",
    "code": "I497",
    "baseCode": "I497",
    "title": "Human AI Interaction Exercise I",
    "credits": 1,
    "language": "J",
    "term": "Winter",
    "school": "IS",
    "masterDiv": {
      "KS": null,
      "IS": "Tech",
      "MS": null
    },
    "instructors": "OKADA · XIE · JI",
    "room": "IS Bldg (TBA)",
    "meetings": [],
    "intensiveDates": "Feb – Mar Intensive",
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "M",
      "category": "Field",
      "field": "Interaction",
      "kind": "Practice",
      "restrictedToTrack": true
    },
    "notes": "1 credit. Restricted to JAIST×Human course students."
  },
  {
    "id": "I499-Winter",
    "code": "I499",
    "baseCode": "I499",
    "title": "Perceptual Experiment and Exercise I",
    "credits": 1,
    "language": "J",
    "term": "Winter",
    "school": "IS",
    "masterDiv": {
      "KS": null,
      "IS": "Tech",
      "MS": null
    },
    "instructors": "HIDAKA · KIDANI",
    "room": "IS Bldg (TBA)",
    "meetings": [],
    "intensiveDates": "Feb – Mar Intensive",
    "offeredIn2026": true,
    "jaistHuman": {
      "level": "M",
      "category": "Field",
      "field": "Human",
      "kind": "Practice",
      "restrictedToTrack": true
    },
    "notes": "1 credit. Restricted to JAIST×Human course students."
  },
  {
    "id": "I240E-Alt",
    "code": "I240E",
    "baseCode": "I240",
    "title": "Cryptography",
    "credits": 2,
    "language": "E",
    "term": "1-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Bsc",
      "MS": "GLA"
    },
    "instructors": "FUJISAKI E",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Not offered in 2026–2027; listed in catalog for Year-2 alternate-year planning."
  },
  {
    "id": "I413E-Alt",
    "code": "I413E",
    "baseCode": "I413",
    "title": "Theoretical Computer Science",
    "credits": 2,
    "language": "E",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "HIROKAWA",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "I419-Alt",
    "code": "I419",
    "baseCode": "I419",
    "title": "Image Information Science",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "YOSHITAKA",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "I427-Alt",
    "code": "I427",
    "baseCode": "I427",
    "title": "System Control Theory",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "ASANO",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "I439-Alt",
    "code": "I439",
    "baseCode": "I439",
    "title": "Speech Information Processing",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "UNOKI",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "I440-Alt",
    "code": "I440",
    "baseCode": "I440",
    "title": "Enhanced Operating Systems",
    "credits": 2,
    "language": "J",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "TANAKA",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "I441-Alt",
    "code": "I441",
    "baseCode": "I441",
    "title": "Advanced Computer Networks",
    "credits": 2,
    "language": "J",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "UDA",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "I448-Alt",
    "code": "I448",
    "baseCode": "I448",
    "title": "Distance Learning System",
    "credits": 2,
    "language": "J",
    "term": "2-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "HASEGAWA · OTA",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "I491E-Alt",
    "code": "I491E",
    "baseCode": "I491",
    "title": "Advanced Machine Learning",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "NGUYEN(LE) · TRAN(VU)",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "jaistHuman": {
      "level": "D",
      "category": "Field",
      "field": "AI",
      "kind": "Lecture"
    },
    "notes": "Offered in alternate years (not offered in 2026–2027; likely 2027–2028)."
  },
  {
    "id": "I615E-Alt",
    "code": "I615E",
    "baseCode": "I615",
    "title": "Robotics",
    "credits": 2,
    "language": "E",
    "term": "1-2",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "CHONG",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027; likely 2027–2028)."
  },
  {
    "id": "I657E-Alt",
    "code": "I657E",
    "baseCode": "I657",
    "title": "Quantum/Materials Informatics",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "IS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "Tech",
      "MS": "GLA"
    },
    "instructors": "HONGO · ICHIBA",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "K413-Alt",
    "code": "K413",
    "baseCode": "K413",
    "title": "Comparative Study of Knowledge Institutions",
    "credits": 2,
    "language": "J",
    "term": "1-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "NAGATA",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "K444E-Alt",
    "code": "K444E",
    "baseCode": "K444",
    "title": "Design Cognition",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "KOOHSARI",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "K611E-Alt",
    "code": "K611E",
    "baseCode": "K611",
    "title": "Next-Generation Management of Technology",
    "credits": 2,
    "language": "E",
    "term": "1-2",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "KOHDA · JAVED",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "K613E-Alt",
    "code": "K613E",
    "baseCode": "K613",
    "title": "Social-Technical Complex Systems",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "KS",
    "masterDiv": {
      "KS": "Bsc",
      "IS": "GLA",
      "MS": "GLA"
    },
    "instructors": "HUYNH",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "M614E-Alt",
    "code": "M614E",
    "baseCode": "M614",
    "title": "Advanced Device Physics",
    "credits": 2,
    "language": "E",
    "term": "1-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "OHDAIRA · MAEDA · HIROSE",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "M615E-Alt",
    "code": "M615E",
    "baseCode": "M615",
    "title": "Advanced Biofunctions",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "TAKAMURA YUZURU · FUJIMOTO · HOHSAKA · HIROSE",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "M616E-Alt",
    "code": "M616E",
    "baseCode": "M616",
    "title": "Advanced Biomaterials",
    "credits": 2,
    "language": "E",
    "term": "2-1",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "HIRATSUKA · TSUTSUI · HAMADA · YAMAGUCHI T",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "M618E-Alt",
    "code": "M618E",
    "baseCode": "M618",
    "title": "Materials Design",
    "credits": 2,
    "language": "E",
    "term": "1-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "MATSUMURA · NISHIDA · MISRA",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "M620E-Alt",
    "code": "M620E",
    "baseCode": "M620",
    "title": "Electronic Properties of Condensed Matter",
    "credits": 2,
    "language": "E",
    "term": "1-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "OSHIMA · KOYANO · TAKAMURA YUKIKO",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  },
  {
    "id": "M623E-Alt",
    "code": "M623E",
    "baseCode": "M623",
    "title": "Intelligent Robotic Systems",
    "credits": 2,
    "language": "E",
    "term": "2-2",
    "school": "MS",
    "masterDiv": {
      "KS": "Tech",
      "IS": "GLA",
      "MS": "Tech"
    },
    "instructors": "JI · NGUYEN(NHAN)",
    "room": "Alternate Year (TBA)",
    "meetings": [],
    "offeredIn2026": false,
    "alternateYear": true,
    "notes": "Offered in alternate years (not offered in 2026–2027)."
  }
];
