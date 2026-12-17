/*
  Builds an iCalendar (.ics) file from the events list.

  This file is shared by two things, so it must not use browser-only APIs:
    - the "Add to my calendar" download in the Calendar page
    - the subscribable feed (/ufnsc-events.ics) generated at build time
      by the plugin in vite.config.ts
*/
import type { CalendarEvent } from '../data/events';

export const FEED_FILENAME = 'ufnsc-events.ics';
export const CALENDAR_NAME = 'UF National Security Club';
const TIMEZONE = 'America/New_York';

const pad = (n: number) => String(n).padStart(2, '0');

function parseTime(time?: string): { h: number; m: number } | null {
  if (!time) return null;
  const match = time.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);
  if (!match) return null;
  let h = Number(match[1]);
  const m = Number(match[2] ?? 0);
  const meridiem = match[3]?.toLowerCase();
  if (meridiem === 'pm' && h < 12) h += 12;
  if (meridiem === 'am' && h === 12) h = 0;
  if (h > 23 || m > 59) return null;
  return { h, m };
}

const escapeText = (text: string) =>
  text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

/** Folds lines longer than 75 characters, as the iCalendar spec requires. */
function fold(line: string): string {
  if (line.length <= 75) return line;
  const parts = [line.slice(0, 75)];
  for (let i = 75; i < line.length; i += 74) parts.push(' ' + line.slice(i, i + 74));
  return parts.join('\r\n');
}

/** Formats a wall-clock time without involving the viewer's time zone. */
function wallClock(y: number, mo: number, d: number, h: number, m: number) {
  const x = new Date(Date.UTC(y, mo - 1, d, h, m));
  return `${x.getUTCFullYear()}${pad(x.getUTCMonth() + 1)}${pad(x.getUTCDate())}T${pad(x.getUTCHours())}${pad(x.getUTCMinutes())}00`;
}

/** Same title on the same date always gives the same ID, so calendar apps update events instead of duplicating them. */
function uidFor(event: CalendarEvent, used: Set<string>): string {
  const slug = event.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  let uid = `${event.date}-${slug}`;
  for (let n = 2; used.has(uid); n++) uid = `${event.date}-${slug}-${n}`;
  used.add(uid);
  return `${uid}@ufnsc.org`;
}

const VTIMEZONE = [
  'BEGIN:VTIMEZONE',
  `TZID:${TIMEZONE}`,
  'BEGIN:DAYLIGHT',
  'TZOFFSETFROM:-0500',
  'TZOFFSETTO:-0400',
  'TZNAME:EDT',
  'DTSTART:19700308T020000',
  'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU',
  'END:DAYLIGHT',
  'BEGIN:STANDARD',
  'TZOFFSETFROM:-0400',
  'TZOFFSETTO:-0500',
  'TZNAME:EST',
  'DTSTART:19701101T020000',
  'RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU',
  'END:STANDARD',
  'END:VTIMEZONE',
];

export function buildIcs(list: CalendarEvent[]): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const used = new Set<string>();
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//UF National Security Club//Events//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${CALENDAR_NAME}`,
    `X-WR-TIMEZONE:${TIMEZONE}`,
    'REFRESH-INTERVAL;VALUE=DURATION:PT12H',
    'X-PUBLISHED-TTL:PT12H',
    ...VTIMEZONE,
  ];

  list.forEach((event) => {
    const [y, mo, d] = event.date.split('-').map(Number);
    const t = parseTime(event.time);
    lines.push('BEGIN:VEVENT', `UID:${uidFor(event, used)}`, `DTSTAMP:${stamp}`);

    if (t) {
      const endParsed = parseTime(event.endTime);
      const startMin = t.h * 60 + t.m;
      let endMin = endParsed ? endParsed.h * 60 + endParsed.m : startMin + 60;
      if (endMin <= startMin) endMin = startMin + 60;
      lines.push(
        `DTSTART;TZID=${TIMEZONE}:${wallClock(y, mo, d, t.h, t.m)}`,
        `DTEND;TZID=${TIMEZONE}:${wallClock(y, mo, d, 0, endMin)}`,
      );
    } else {
      const next = new Date(Date.UTC(y, mo - 1, d + 1));
      lines.push(
        `DTSTART;VALUE=DATE:${y}${pad(mo)}${pad(d)}`,
        `DTEND;VALUE=DATE:${next.getUTCFullYear()}${pad(next.getUTCMonth() + 1)}${pad(next.getUTCDate())}`,
      );
    }

    lines.push(`SUMMARY:${escapeText(event.title)}`);
    if (event.location) lines.push(`LOCATION:${escapeText(event.location)}`);
    if (event.description) lines.push(`DESCRIPTION:${escapeText(event.description)}`);
    lines.push('END:VEVENT');
  });

  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}

/** Today's date (YYYY-MM-DD) in the club's time zone. */
export function todayInClubZone(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** Events happening today or later; past events are left out. */
export function upcomingEvents(list: CalendarEvent[], now: Date = new Date()): CalendarEvent[] {
  const today = todayInClubZone(now);
  return list.filter((event) => event.date >= today);
}
