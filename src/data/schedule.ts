/**
 * Club schedule data. Officers: edit this file to update the site — every date
 * on the Meetings & Competitions page is driven from here.
 *
 * Dates are ISO (YYYY-MM-DD) so they sort and format predictably.
 */

export type Meeting = {
  date: string;
  title: string;
  room: string;
  time: string;
  description: string;
};

export type Competition = {
  date: string;
  /** Multi-day comps: the last day. Omit for single-day comps. */
  endDate?: string;
  name: string;
  location: string;
  events: string[];
  registration: "Open" | "Opens soon" | "Waitlist" | "Closed";
  url?: string;
};

export const MEETING_INFO = {
  day: "Every Thursday",
  time: "3:15 – 4:30 PM",
  room: "Room 2408",
  note: "Drop in whenever — no need to come every week, and no cube of your own required.",
};

export const MEETINGS: Meeting[] = [
  {
    date: "2026-08-20",
    title: "First Meeting of the Year",
    room: "Room 2408",
    time: "3:15 – 4:30 PM",
    description:
      "Intro to the club, officer introductions, and free solving. Loaner cubes available if you don't have one yet.",
  },
  {
    date: "2026-08-27",
    title: "Beginner's Method Workshop",
    room: "Room 2408",
    time: "3:15 – 4:30 PM",
    description:
      "Learn to solve the 3x3 from scratch, layer by layer. Officers walk through it step by step with anyone who's new.",
  },
  {
    date: "2026-09-03",
    title: "Intro to F2L",
    room: "Room 2408",
    time: "3:15 – 4:30 PM",
    description:
      "The first big speed jump past the beginner's method — pairing corners and edges intuitively instead of algorithmically.",
  },
  {
    date: "2026-09-10",
    title: "Club Mock Competition #1",
    room: "Room 2408",
    time: "3:15 – 4:45 PM",
    description:
      "Full WCA-style 3x3 round with real scramblers, timers, and judges. The best way to practice before an official comp.",
  },
  {
    date: "2026-09-17",
    title: "Big Cubes Day",
    room: "Room 2408",
    time: "3:15 – 4:30 PM",
    description: "4x4 and 5x5 — reduction method, parity algorithms, and how to keep your turning smooth on bigger puzzles.",
  },
  {
    date: "2026-09-24",
    title: "Officer Elections & Team Relay",
    room: "Room 2408",
    time: "3:15 – 4:30 PM",
    description: "Vote on next semester's officers, then split into teams for a 2x2-through-5x5 relay race.",
  },
];

export const COMPETITIONS: Competition[] = [
  {
    date: "2026-09-26",
    name: "Bay Area Fall Open 2026",
    location: "San Ramon, CA",
    events: ["3x3", "2x2", "4x4", "Pyraminx", "Skewb"],
    registration: "Open",
  },
  {
    date: "2026-10-17",
    endDate: "2026-10-18",
    name: "Tri-Valley Championship 2026",
    location: "Pleasanton, CA",
    events: ["3x3", "2x2", "4x4", "5x5", "OH", "Megaminx"],
    registration: "Opens soon",
  },
  {
    date: "2026-11-14",
    name: "Dougherty Valley Cubing Open 2026",
    location: "Dougherty Valley High School — San Ramon, CA",
    events: ["3x3", "2x2", "3x3 One-Handed", "Pyraminx"],
    registration: "Opens soon",
  },
  {
    date: "2026-12-12",
    name: "East Bay Winter 2026",
    location: "Dublin, CA",
    events: ["3x3", "2x2", "Square-1", "Clock"],
    registration: "Waitlist",
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parts(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  return { month: MONTHS[d.getUTCMonth()]!, day: d.getUTCDate(), year: d.getUTCFullYear() };
}

/**
 * "Nov 14, 2026" for a single day, collapsing shared month/year across a range:
 * "Oct 17–18, 2026", "Oct 31 – Nov 1, 2026", "Dec 31, 2026 – Jan 1, 2027".
 */
export function formatDate(date: string, endDate?: string) {
  const a = parts(date);
  if (!endDate) return `${a.month} ${a.day}, ${a.year}`;

  const b = parts(endDate);
  if (a.year !== b.year) return `${a.month} ${a.day}, ${a.year} – ${b.month} ${b.day}, ${b.year}`;
  if (a.month !== b.month) return `${a.month} ${a.day} – ${b.month} ${b.day}, ${b.year}`;
  return `${a.month} ${a.day}–${b.day}, ${b.year}`;
}

export function weekday(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
}
