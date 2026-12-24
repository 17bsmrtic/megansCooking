import { Lesson } from './lessons';
import { SITE } from './site.config';

const pad = (n: number) => String(n).padStart(2, '0');
const stamp = (d: Date) =>
  `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
const escapeText = (s: string) => s.replace(/([\\;,])/g, '\\$1');

export function endOf(lesson: Lesson): Date {
  return new Date(new Date(lesson.start).getTime() + lesson.hours * 3_600_000);
}

export function toIcs(lesson: Lesson): string {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Cooking lessons//EN',
    'BEGIN:VEVENT',
    `UID:${lesson.id}-${lesson.start}@cooking-lessons`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART:${stamp(new Date(lesson.start))}`,
    `DTEND:${stamp(endOf(lesson))}`,
    `SUMMARY:${escapeText(lesson.title)}`,
    `LOCATION:${escapeText(SITE.address)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

export function downloadIcs(lesson: Lesson): void {
  const url = URL.createObjectURL(new Blob([toIcs(lesson)], { type: 'text/calendar' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${lesson.id}.ics`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
