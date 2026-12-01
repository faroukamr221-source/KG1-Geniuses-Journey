import { useState, useMemo, useCallback } from 'react';
import { GameShell } from '@/components/GameShell';
import { useGame } from '@/context';
import { sfx } from '@/audio';

const POOL = ['🍎', '🎈', '⭐', '🐟', '🌸', '🍓', '🦋', '🐠', '🍒', '🍪', '🚗', '🦄', '🐝', '🐬', '🍀'];

interface Props { level: number; maxLevels: number; onHome: () => void; onResult: (s: number) => void; }

// Show a grid of identical items, with one different. Tap the different one.
export function DifferenceGame({ level, maxLevels, onHome, onResult }: Props) {
  const { t, say } = useGame();
  const [mistakes, setMistakes] = useState(0);
  const [success, setSuccess] = useState(false);

  const puzzle = useMemo(() => {
    const count = Math.min(12, 4 + level * 2); // grows with level
    const common = POOL[Math.floor(Math.random() * POOL.length)];
    let odd = POOL[Math.floor(Math.random() * POOL.length)];
    while (odd === common) odd = POOL[Math.floor(Math.random() * POOL.length)];
    const oddIdx = Math.floor(Math.random() * count);
    const items = Array.from({ length: count }).map((_, i) => (i === oddIdx ? odd : common));
    return { items, oddIdx };
  }, [level]);

  const pick = useCallback((idx: number) => {
    if (success) return;
    if (idx === puzzle.oddIdx) {
      sfx.correct();
      say(t('correct'));
      setSuccess(true);
    } else {
      sfx.wrong();
      setMistakes((m) => m + 1);
      say(t('m_trynear'));
    }
  }, [success, puzzle, say, t]);

  const cols = puzzle.items.length <= 6 ? 3 : puzzle.items.length <= 9 ? 3 : 4;

  return (
    <GameShell
      level={level} maxLevels={maxLevels} title={t('difference')}
      instruction={t('ins_difference')} onHome={onHome} onResult={onResult} mistakes={mistakes} success={success}
    >
      <div className="flex flex-col items-center">
        <div className="grid gap-2 sm:gap-3" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>
          {puzzle.items.map((it, i) => (
            <button
              key={i}
              onClick={() => pick(i)}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white/85 shadow-lg flex items-center justify-center text-5xl game-tile"
            >
              {it}
            </button>
          ))}
        </div>
      </div>
    </GameShell>
  );
}
