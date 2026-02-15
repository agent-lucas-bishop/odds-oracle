import { motion } from 'framer-motion';
import { formatProbability, formatAsOdds, getLetterGrade, getGradeColor } from '../utils/scoring';

interface Props {
  guess: number;
  actual: number;
  score: number;
  onNext: () => void;
  questionNum: number;
  totalQuestions: number;
}

export default function ResultCard({ guess, actual, score, onNext, questionNum, totalQuestions }: Props) {
  const grade = getLetterGrade(score);
  const color = getGradeColor(grade);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="result-card"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
        className="grade-circle"
        style={{ borderColor: color, color }}
      >
        <span className="grade-letter">{grade}</span>
        <span className="grade-score">{score}/100</span>
      </motion.div>

      <div className="result-comparison">
        <div className="result-row">
          <span className="result-label">Your guess</span>
          <span className="result-value">{formatProbability(guess)}</span>
          <span className="result-odds">{formatAsOdds(guess)}</span>
        </div>
        <div className="result-row actual">
          <span className="result-label">Actual odds</span>
          <span className="result-value" style={{ color: '#4ade80' }}>{formatProbability(actual)}</span>
          <span className="result-odds">{formatAsOdds(actual)}</span>
        </div>
      </div>

      <button onClick={onNext} className="next-btn" autoFocus>
        {questionNum < totalQuestions ? `Next (${questionNum}/${totalQuestions})` : 'See Results'}
      </button>
    </motion.div>
  );
}
