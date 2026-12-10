export function normalizeKoreanText(text: string): string {
  return text
    .trim()
    .replace(/[\s.,!?~"'()]/g, '')
    .toLowerCase();
}

export function isKoreanSpeechMatch(spoken: string, target: string): boolean {
  const a = normalizeKoreanText(spoken);
  const b = normalizeKoreanText(target);
  if (!a || !b) return false;
  if (a === b) return true;
  if (a.includes(b) || b.includes(a)) return true;

  // Simple Levenshtein distance tolerance for short phrases
  const maxDist = b.length <= 3 ? 1 : Math.floor(b.length * 0.25);
  return levenshtein(a, b) <= maxDist;
}

function levenshtein(a: string, b: string): number {
  const dp: number[][] = Array.from({ length: a.length + 1 }, () =>
    Array(b.length + 1).fill(0)
  );
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[a.length][b.length];
}
