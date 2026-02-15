import { motion } from 'framer-motion';
import { getLetterGrade, getGradeColor, getHighScores, saveHighScore } from '../utils/scoring';
import { useEffect, useState } from 'react';

interface RoundResult {
  question: string;
  guess: number;
  actual: number;
  score: number;
}

interface Props {
  results: RoundResult[];
  onPlayAgain: () => void;
}

export default function GameOver({ results, onPlayAgain }: Props) {
  const totalScore = results.reduce((s, r) => s + r.score, 0);
  const avgScore = Math.round(totalScore / results.length);
  const grade = getLetterGrade(avgScore);
  const color = getGradeColor(grade);
  const goodAnswers = results.filter(r => r.score >= 70).length;
  const [isNewHigh, setIsNewHigh] = useState(false);

  useEffect(() => {
    const scores = getHighScores();
    const isHigh = scores.length < 10 || totalScore > (scores[scores.length - 1]?.score ?? 0);
    if (isHigh) setIsNewHigh(true);
    saveHighScore({ score: totalScore, date: new Date().toISOString(), questionsCorrect: goodAnswers });
  }, []);

  function shareResults() {
    const text = `🎲 Odds Oracle\n\nScore: ${totalScore}/${results.length * 100} (${grade})\n${goodAnswers}/${results.length} close guesses\n\nCan you beat my score?\nhttps://odds-oracle.vercel.app`;
    navigator.clipboard.writeText(text).then(() => alert('Copied to clipboard!'));
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="game-over">
      {isNewHigh && (
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="new-high"
        >
          🏆 New High Score!
        </motion.div>
      )}

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200 }}
        className="final-grade"
        style={{ borderColor: color, color }}
      >
        <span style={{ fontSize: 48 }}>{grade}</span>
        <span style={{ fontSize: 20 }}>{totalScore} pts</span>
      </motion.div>

      <p style={{ color: '#9ca3af', margin: '8px 0 24px' }}>
        {goodAnswers}/{results.length} close guesses · Average: {avgScore}/100
      </p>

      <div className="results-list">
        {results.map((r, i) => (
          <motion.div
            key={i}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.05 }}
            className="result-item"
          >
            <span className="result-item-q">{r.question}</span>
            <span className="result-item-score" style={{ color: getGradeColor(getLetterGrade(r.score)) }}>
              {r.score}
            </span>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
        <button onClick={onPlayAgain} className="submit-btn" style={{ flex: 1 }}>
          Play Again
        </button>
        <button onClick={shareResults} className="share-btn" style={{ flex: 1 }}>
          📋 Share
        </button>
      </div>

      <HighScoreTable />
    </motion.div>
  );
}

function HighScoreTable() {
  const scores = getHighScores();
  if (scores.length === 0) return null;

  return (
    <div className="high-scores">
      <h3>🏆 Top Scores</h3>
      {scores.slice(0, 5).map((s, i) => (
        <div key={i} className="hs-row">
          <span>#{i + 1}</span>
          <span>{s.score} pts</span>
          <span>{new Date(s.date).toLocaleDateString()}</span>
        </div>
      ))}
    </div>
  );
}
