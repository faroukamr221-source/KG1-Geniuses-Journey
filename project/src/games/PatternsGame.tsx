import { useState, useMemo, useCallback } from 'react';
import { GameShell } from '@/components/GameShell';
import { useGame } from '@/context';
import { sfx } from '@/audio';

const SHAPES = ['⭐', '🔵', '🟦', '🔺', '🟢', '🟡', '🟣', '🔶', '❤️'];

interface Props { level: number; maxLevels: number; onHome: () => void; onResult: (s: number) => void; }

// Show a sequence with one missing at the end; choose the right shape from options.
export function PatternsGame({ level, maxLevels, onHome, onResult }: Props) {
  const { t, say } = useGame();
  const [mistakes, setMistakes] = useState(0);
  const [success, setSuccess] = useState(false);

  const puzzle = useMemo(() => {
    // length grows with level
    const len = Math.min(6, 3 + level);
    // alternating pattern between 2 shapes (simple for KG1)
    const a = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    let b = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    while (b === a) b = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    const seq = Array.from({ length: len }).map((_, i) => (i % 2 === 0 ? a : b));
    const answer = seq[len - 1];
    const visible = seq.slice(0, len - 1);
    // choices
    const choices = new Set<string>([answer]);
    while (choices.size < 3) choices.add(SHAPES[Math.floor(Math.random() * SHAPES.length)]);
    return { visible, answer, choices: Array.from(choices).sort(() => Math.random() - 0.5) };
  }, [level]);

  const pick = useCallback((s: string) => {
    if (success) return;
    if (s === puzzle.answer) {
      sfx.correct();
      say(t('correct'));
      setSuccess(true);
    } else {
      sfx.wrong();
      setMistakes((m) => m + 1);
      say(t('m_trynear'));
    }
  }, [success, puzzle, say, t]);

  return (
    <GameShell
      level={level} maxLevels={maxLevels} title={t('patterns')}
      instruction={t('ins_patterns')} onHome={onHome} onResult={onResult} mistakes={mistakes} success={success}
    >
      <div className="flex flex-col items-center gap-6">
        <div className="flex gap-2 flex-wrap justify-center bg-white/80 rounded-3xl p-4 shadow-lg">
          {puzzle.visible.map((s, i) => (
            <span key={i} className="text-5xl w-14 h-14 flex items-center justify-center">{s}</span>
          ))}
          <span className="text-5xl w-14 h-14 flex items-center justify-center bg-primary-200 rounded-2xl text-primary-500 font-bold">؟</span>
        </div>
        <div className="flex gap-4 justify-center">
          {puzzle.choices.map((s, i) => (
            <button
              key={i}
              onClick={() => pick(s)}
              className="w-20 h-20 rounded-2xl bg-white/85 shadow-lg flex items-center justify-center text-5xl game-tile"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </GameShell>
  );
}
