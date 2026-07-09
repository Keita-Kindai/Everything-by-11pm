export const TARGET_CLOSE_HOUR = 23;
export const TARGET_CLOSE_LABEL = "23:00";

export function getDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getDisplayDate(date: Date): string {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  }).format(date);
}

export function addDays(date: Date, days: number): Date {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + days);
  return nextDate;
}

export function getTargetCloseTime(date: Date): Date {
  const target = new Date(date);
  target.setHours(TARGET_CLOSE_HOUR, 0, 0, 0);
  return target;
}

export function isBeforeTargetClose(date: Date): boolean {
  return date.getTime() <= getTargetCloseTime(date).getTime();
}

export function formatTime(date: Date): string {
  return new Intl.DateTimeFormat("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function getRecentDateKeys(days: number, endDate = new Date()): string[] {
  return Array.from({ length: days }, (_, index) => {
    const offset = index - days + 1;
    return getDateKey(addDays(endDate, offset));
  });
}
