const AEST_TIMEZONE = "Australia/Sydney";

export function getAESTNow(): Date {
  const nowStr = new Date().toLocaleString("en-AU", {
    timeZone: AEST_TIMEZONE,
  });
  return new Date(nowStr);
}

export function getTodayDateString(): string {
  // Use Intl.DateTimeFormat to reliably get AEST date parts
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: AEST_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(new Date()); // returns YYYY-MM-DD
}

export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(dateStr: string, days: number): string {
  const date = parseDate(dateStr);
  date.setDate(date.getDate() + days);
  return formatDate(date);
}

export function getDayOfWeek(dateStr: string): number {
  return parseDate(dateStr).getDay(); // 0=Sun, 6=Sat
}

export function getWeekDates(dateStr: string): string[] {
  const date = parseDate(dateStr);
  const day = date.getDay();
  // Start from Monday (1), if Sunday (0) go back 6
  const mondayOffset = day === 0 ? -6 : 1 - day;
  const monday = new Date(date);
  monday.setDate(date.getDate() + mondayOffset);

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return formatDate(d);
  });
}

export function formatDisplayDate(dateStr: string): string {
  const date = parseDate(dateStr);
  return date.toLocaleDateString("en-AU", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function formatWeekDay(dateStr: string): string {
  const date = parseDate(dateStr);
  return date.toLocaleDateString("en-AU", { weekday: "short" });
}

export function formatDayNumber(dateStr: string): string {
  const date = parseDate(dateStr);
  return date.toLocaleDateString("en-AU", { day: "numeric" });
}
