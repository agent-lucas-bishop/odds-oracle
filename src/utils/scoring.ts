// Log-scale scoring: measures distance in orders of magnitude
// Being off by 1% when answer is 50% vs 0.001% are very different errors
export function calculateScore(guess: number, actual: number): number {
  // Both in percentage form. Clamp guess to avoid log(0)
  const g = Math.max(guess, 1e-70);
  const a = Math.max(actual, 1e-70);
  
  const logGuess = Math.log10(g);
  const logActual = Math.log10(a);
  const logDiff = Math.abs(logGuess - logActual);
  
  // Score: 100 for exact, drops off with log distance
  // 1 order of magnitude off ≈ 50 points, 2 orders ≈ 25, etc.
  const score = Math.max(0, Math.round(100 * Math.pow(0.5, logDiff)));
  return score;
}

export function getLetterGrade(score: number): string {
  if (score >= 90) return 'A+';
  if (score >= 80) return 'A';
  if (score >= 70) return 'B';
  if (score >= 60) return 'C';
  if (score >= 50) return 'D';
  return 'F';
}

export function getGradeColor(grade: string): string {
  if (grade.startsWith('A')) return '#4ade80';
  if (grade === 'B') return '#60a5fa';
  if (grade === 'C') return '#fbbf24';
  if (grade === 'D') return '#fb923c';
  return '#ef4444';
}

export function formatProbability(p: number): string {
  if (p >= 1) return `${p.toFixed(1)}%`;
  if (p >= 0.01) return `${p.toFixed(3)}%`;
  if (p >= 0.0001) return `${p.toFixed(5)}%`;
  if (p === 0) return '0%';
  return p.toExponential(2) + '%';
}

export function formatAsOdds(p: number): string {
  if (p >= 50) return `${(100/p).toFixed(1)} in ${(100/(100-p)).toFixed(0)}`;
  if (p <= 0) return '∞ to 1';
  const oneIn = Math.round(100 / p);
  if (oneIn >= 1e12) return `1 in ${oneIn.toExponential(1)}`;
  if (oneIn >= 1e6) return `1 in ${(oneIn/1e6).toFixed(1)}M`;
  if (oneIn >= 1e3) return `1 in ${(oneIn/1e3).toFixed(1)}K`;
  return `1 in ${oneIn}`;
}

export interface HighScore {
  score: number;
  date: string;
  questionsCorrect: number; // scored 70+
}

export function getHighScores(): HighScore[] {
  try {
    return JSON.parse(localStorage.getItem('odds-oracle-high-scores') || '[]');
  } catch { return []; }
}

export function saveHighScore(entry: HighScore): HighScore[] {
  const scores = getHighScores();
  scores.push(entry);
  scores.sort((a, b) => b.score - a.score);
  const top = scores.slice(0, 10);
  localStorage.setItem('odds-oracle-high-scores', JSON.stringify(top));
  return top;
}
