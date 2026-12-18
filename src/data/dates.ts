// Sample appointments are counted from today, so the pages never show dates that have passed.
const formats = {
  full: { weekday: 'long', month: 'short', day: 'numeric' },
  long: { month: 'long', day: 'numeric' },
  short: { weekday: 'short', month: 'short', day: 'numeric' },
  day: { month: 'short', day: 'numeric' },
  year: { month: 'short', day: 'numeric', year: 'numeric' },
  weekday: { weekday: 'short' },
  date: { day: 'numeric' },
  month: { month: 'short' },
} satisfies Record<string, Intl.DateTimeFormatOptions>;

export type DayFormat = keyof typeof formats;

export const dayFromNow = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};

export const dayText = (days: number, format: DayFormat = 'full') => dayFromNow(days).toLocaleDateString('en-US', formats[format]);
