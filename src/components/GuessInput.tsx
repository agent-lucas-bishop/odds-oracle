import { useState, useRef } from 'react';

interface Props {
  onSubmit: (guess: number) => void;
  disabled: boolean;
}

// Custom input: type a percentage OR use preset quick-picks
export default function GuessInput({ onSubmit, disabled }: Props) {
  const [value, setValue] = useState('');
  const [mode, setMode] = useState<'percent' | 'oneIn'>('percent');
  const inputRef = useRef<HTMLInputElement>(null);

  const quickPicks = [
    { label: '50%', value: 50 },
    { label: '10%', value: 10 },
    { label: '1%', value: 1 },
    { label: '0.1%', value: 0.1 },
    { label: '0.01%', value: 0.01 },
    { label: '0.001%', value: 0.001 },
  ];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const num = parseFloat(value);
    if (isNaN(num) || num < 0) return;
    
    let pct: number;
    if (mode === 'oneIn') {
      pct = num === 0 ? 0 : 100 / num;
    } else {
      pct = num;
    }
    onSubmit(pct);
    setValue('');
  }

  function handleQuickPick(pct: number) {
    if (disabled) return;
    onSubmit(pct);
    setValue('');
  }

  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, justifyContent: 'center' }}>
        <button
          className={`mode-btn ${mode === 'percent' ? 'active' : ''}`}
          onClick={() => { setMode('percent'); inputRef.current?.focus(); }}
        >
          Percentage
        </button>
        <button
          className={`mode-btn ${mode === 'oneIn' ? 'active' : ''}`}
          onClick={() => { setMode('oneIn'); inputRef.current?.focus(); }}
        >
          1 in X
        </button>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <div style={{ position: 'relative', flex: 1 }}>
          {mode === 'oneIn' && (
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', fontSize: 14 }}>
              1 in
            </span>
          )}
          <input
            ref={inputRef}
            type="number"
            step="any"
            min="0"
            value={value}
            onChange={e => setValue(e.target.value)}
            placeholder={mode === 'percent' ? 'Enter percentage...' : 'Enter number...'}
            disabled={disabled}
            className="guess-input"
            style={{ paddingLeft: mode === 'oneIn' ? 48 : 12 }}
            autoFocus
          />
          {mode === 'percent' && (
            <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }}>%</span>
          )}
        </div>
        <button type="submit" disabled={disabled || !value} className="submit-btn">
          Lock In
        </button>
      </form>

      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
        {quickPicks.map(qp => (
          <button
            key={qp.label}
            className="quick-pick"
            onClick={() => handleQuickPick(qp.value)}
            disabled={disabled}
          >
            {qp.label}
          </button>
        ))}
      </div>
    </div>
  );
}
