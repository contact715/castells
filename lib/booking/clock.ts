/*
  Время на странице записи. Посетитель видит СВОИ часы, а блок Mosco ниже
  показывает часы компании (Калифорния), поэтому разница всегда названа словами.
  Дни тоже режутся по дню посетителя: вечер в Калифорнии для Европы — уже завтра.
*/

/** Intl ставит между временем и PM узкий пробел, которого нет в нашем шрифте. */
const clean = (words: string): string => words.replace(/[  ]/g, ' ');

export const format = (at: number, zone: string, options: Intl.DateTimeFormatOptions): string =>
  clean(new Intl.DateTimeFormat('en-US', { timeZone: zone, ...options }).format(at));

export const visitorZone = (): string => Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Los_Angeles';

export const timeOf = (at: number, zone: string): string => format(at, zone, { hour: 'numeric', minute: '2-digit' });

/** «Tue, Dec 8, 2:00 PM» */
export const shortMoment = (at: number, zone: string): string =>
  `${format(at, zone, { weekday: 'short', month: 'short', day: 'numeric' })}, ${timeOf(at, zone)}`;

/** «Tuesday, December 8, 2:00 PM» */
export const longMoment = (at: number, zone: string): string =>
  `${format(at, zone, { weekday: 'long', month: 'long', day: 'numeric' })}, ${timeOf(at, zone)}`;

/** День «2026-12-08» на часах пояса. */
export function dayOf(at: number, zone: string): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(at)
      .map((part) => [part.type, part.value])
  );
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function addDays(day: string, count: number): string {
  const moment = new Date(`${day}T00:00:00Z`);
  moment.setUTCDate(moment.getUTCDate() + count);
  return moment.toISOString().slice(0, 10);
}

/** Название дня «2026-12-08»; сам день — не момент, пояс тут ни при чём. */
export const dayWords = (day: string, options: Intl.DateTimeFormatOptions): string =>
  format(Date.parse(`${day}T12:00:00Z`), 'UTC', options);

/** «December 4 to 10», «December 28 to January 3» */
export function weekWords(first: string, last: string): string {
  const start = dayWords(first, { month: 'long', day: 'numeric' });
  const sameMonth = first.slice(0, 7) === last.slice(0, 7);
  return `${start} to ${dayWords(last, sameMonth ? { day: 'numeric' } : { month: 'long', day: 'numeric' })}`;
}

/** Минуты от UTC в этот момент (летнее время учтено). */
function offset(at: number, zone: string): number {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric',
    }).formatToParts(at).map((part) => [part.type, Number(part.value)])
  );
  const wall = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
  return Math.round((wall - Math.floor(at / 60000) * 60000) / 60000);
}

export const sameClock = (at: number, one: string, other: string): boolean => offset(at, one) === offset(at, other);

export const placeOf = (zone: string): string =>
  zone === 'America/Los_Angeles' ? 'California' : (zone.split('/').pop() ?? zone).replace(/_/g, ' ');

function lengthWords(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours ? `${hours} ${hours === 1 ? 'hour' : 'hours'}` : '', rest ? `${rest} minutes` : ''].filter(Boolean).join(' ');
}

/** Чьи это часы и на сколько отстаём мы. */
export function clockLine(at: number, visitor: string, company: string): string {
  const gap = offset(at, company) - offset(at, visitor);
  if (gap === 0) return `Times are in ${placeOf(company)} time, the same as yours.`;
  return `Times are on your clock. We are in ${placeOf(company)}, ${lengthWords(Math.abs(gap))} ${gap < 0 ? 'behind' : 'ahead'}.`;
}

/** Тот же момент, как его покажет блок Mosco: «11:00 AM», а если там другой день — с днём. */
export const companyMoment = (at: number, visitor: string, company: string): string =>
  dayOf(at, visitor) === dayOf(at, company) ? timeOf(at, company) : shortMoment(at, company);

export interface Day {
  day: string;
  times: { start: string; at: number }[];
}

/** Свободное время по дням посетителя: от сегодня до конца окна записи, пустые дни тоже. */
export function visitorDays(starts: string[], daysAhead: number, zone: string, now: number): Day[] {
  const today = dayOf(now, zone);
  const slots = starts.map((start) => ({ start, at: Date.parse(start) })).filter((slot) => slot.at > now).sort((a, b) => a.at - b.at);
  const byDay = new Map<string, Day['times']>();
  slots.forEach((slot) => {
    const day = dayOf(slot.at, zone);
    byDay.set(day, [...(byDay.get(day) ?? []), slot]);
  });
  const lastSlot = slots.length ? dayOf(slots[slots.length - 1].at, zone) : today;
  const days: Day[] = [];
  for (let day = today; day <= lastSlot || days.length < daysAhead || days.length % 7 !== 0; day = addDays(day, 1)) {
    days.push({ day, times: byDay.get(day) ?? [] });
  }
  return days;
}

/** Утро, день, вечер — на часах посетителя. */
export function partsOfDay(day: Day, zone: string): { name: string; times: Day['times'] }[] {
  const hour = (at: number) => Number(new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', hour: 'numeric' }).format(at));
  return [
    { name: 'Morning', times: day.times.filter((slot) => hour(slot.at) < 12) },
    { name: 'Afternoon', times: day.times.filter((slot) => hour(slot.at) >= 12 && hour(slot.at) < 17) },
    { name: 'Evening', times: day.times.filter((slot) => hour(slot.at) >= 17) },
  ].filter((part) => part.times.length);
}
