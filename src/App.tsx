import { useState, useCallback } from 'react';
import { getRandomQuestions } from './data/questions';
import type { Question } from './data/questions';
import { calculateScore } from './utils/scoring';
import BellCurve from './components/BellCurve';
import GuessInput from './components/GuessInput';
import ResultCard from './components/ResultCard';
import GameOver from './components/GameOver';
import './App.css';

const QUESTIONS_PER_ROUND = 10;

interface RoundResult {
  question: string;
  guess: number;
  actual: number;
  score: number;
}

type GameState = 'menu' | 'playing' | 'showing-result' | 'game-over';

const categoryEmoji: Record<string, string> = {
  casino: '🎰',
  everyday: '🌍',
  sports: '⚽',
  science: '🔬',
  absurd: '🤯',
};

function App() {
  const [state, setState] = useState<GameState>('menu');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [results, setResults] = useState<RoundResult[]>([]);
  const [lastGuess, setLastGuess] = useState(0);
  const [lastScore, setLastScore] = useState(0);

  const startGame = useCallback(() => {
    setQuestions(getRandomQuestions(QUESTIONS_PER_ROUND));
    setCurrentIdx(0);
    setResults([]);
    setState('playing');
  }, []);

  function handleGuess(guess: number) {
    const q = questions[currentIdx];
    const score = calculateScore(guess, q.probability);
    setLastGuess(guess);
    setLastScore(score);
    setResults(prev => [...prev, { question: q.text, guess, actual: q.probability, score }]);
    setState('showing-result');
  }

  function handleNext() {
    if (currentIdx + 1 >= QUESTIONS_PER_ROUND) {
      setState('game-over');
    } else {
      setCurrentIdx(i => i + 1);
      setState('playing');
    }
  }

  const q = questions[currentIdx];

  return (
    <div className="app">
      <BellCurve className="bg-curve" />

      {state === 'menu' && (
        <div className="menu">
          <div className="logo">
            <span className="logo-icon">🎲</span>
            <h1>Odds Oracle</h1>
            <p className="tagline">How well do you know probability?</p>
          </div>
          <p className="desc">
            10 scenarios. Guess the odds. Score points based on how close you get.
            <br />
            <span style={{ color: '#9ca3af' }}>Casino · Everyday · Sports · Science · Absurd</span>
          </p>
          <button onClick={startGame} className="start-btn">
            Start Round
          </button>
        </div>
      )}

      {state === 'playing' && q && (
        <div className="question-screen">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${((currentIdx) / QUESTIONS_PER_ROUND) * 100}%` }} />
          </div>
          <div className="q-header">
            <span className="q-num">Q{currentIdx + 1}/{QUESTIONS_PER_ROUND}</span>
            <span className="q-cat">{categoryEmoji[q.category]} {q.category}</span>
          </div>
          <h2 className="q-text">What are the odds of...</h2>
          <p className="q-scenario">{q.text}?</p>
          <GuessInput onSubmit={handleGuess} disabled={false} />
        </div>
      )}

      {state === 'showing-result' && q && (
        <div className="question-screen">
          <div className="q-header">
            <span className="q-cat">{categoryEmoji[q.category]} {q.category}</span>
          </div>
          <p className="q-scenario" style={{ marginBottom: 20 }}>{q.text}</p>
          <ResultCard
            guess={lastGuess}
            actual={q.probability}
            score={lastScore}
            onNext={handleNext}
            questionNum={currentIdx + 1}
            totalQuestions={QUESTIONS_PER_ROUND}
          />
        </div>
      )}

      {state === 'game-over' && (
        <GameOver results={results} onPlayAgain={startGame} />
      )}
    </div>
  );
}

export default App;
