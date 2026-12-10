export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isStreakBroken(lastActiveDate: string): boolean {
  if (!lastActiveDate) return false;
  const today = getLocalDateKey();
  if (lastActiveDate === today) return false;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = getLocalDateKey(yesterday);

  return lastActiveDate !== yesterdayKey;
}

export function recordDailyLessonActivity(
  lastActiveDate: string,
  currentStreak: number
): { streakDays: number; lastActiveDate: string } {
  const today = getLocalDateKey();
  if (lastActiveDate === today) {
    return { streakDays: Math.max(1, currentStreak), lastActiveDate: today };
  }
  if (isStreakBroken(lastActiveDate)) {
    return { streakDays: 1, lastActiveDate: today };
  }
  return { streakDays: currentStreak + 1, lastActiveDate: today };
}
