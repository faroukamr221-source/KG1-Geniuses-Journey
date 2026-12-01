import { useState, useMemo, useCallback, useEffect } from 'react';
import { GameShell } from '@/components/GameShell';
import { useGame } from '@/context';
import { sfx } from '@/audio';

const EMOJIS = ['🍎', '🎈', '⭐', '🐟', '🌸', '🍓', '🦋', '🐠', '🍒', '🍪', '🚗', '🦄'];

interface Props { level: number; maxLevels: number; onHome: () => void; onResult: (s: number) => void; }

// Two columns: left items and right items (shuffled). Tap a left then a matching right.
export function MatchingGame({ level, maxLevels, onHome, onResult }: Props) {
  const { t, say } = useGame();
  const [mistakes, setMistakes] = useState(0);
  const [success, setSuccess] = useState(false);
  const [leftSel, setLeftSel] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());

  const pairs = Math.min(5, 2 + level);

  const { left, right } = useMemo(() => {
    const pool = [...EMOJIS].sort(() => Math.random() - 0.5).slice(0, pairs);
    return {
      left: pool.map((e, i) => ({ e, id: `l${i}` })),
      right: [...pool].sort(() => Math.random() - 0.5).map((e, i) => ({ e, id: `r${i}` })),
    };
  }, [level, pairs]);

  useEffect(() => {
    if (matched.size === pairs && !success) {
      sfx.win();
      say(t('m_levelcomplete'));
      setSuccess(true);
    }
  }, [matched, pairs, success, say, t]);

  const onLeft = useCallback((idx: number) => {
    if (success || matched.has(left[idx].e)) return;
    sfx.tap();
    setLeftSel(idx);
  }, [success, matched, left]);

  const onRight = useCallback((idx: number) => {
    if (success || leftSel === null) return;
    if (matched.has(right[idx].e)) return;
    if (right[idx].e === left[leftSel].e) {
      sfx.correct();
      setMatched((prev) => new Set(prev).add(right[idx].e));
      setLeftSel(null);
    } else {
      sfx.wrong();
      setMistakes((m) => m + 1);
      say(t('m_trynear'));
      setLeftSel(null);
    }
  }, [success, leftSel, matched, right, left, say, t]);

  return (
    <GameShell
      level={level} maxLevels={maxLevels} title={t('matching')}
      instruction={t('ins_matching')} onHome={onHome} onResult={onResult} mistakes={mistakes} success={success}
    >
      <div className="flex justify-center gap-6 sm:gap-10">
        <div className="flex flex-col gap-3">
          {left.map((c, i) => {
            const done = matched.has(c.e);
            const sel = leftSel === i;
            return (
              <button
                key={c.id}
                onClick={() => onLeft(i)}
                disabled={done}
                className={`w-20 h-20 rounded-2xl shadow-lg flex items-center justify-center text-5xl game-tile ${done ? 'opacity-40' : ''} ${sel ? 'ring-4 ring-accent-400' : 'bg-white/85'}`}
              >
                {c.e}
              </button>
            );
          })}
        </div>
        <div className="flex flex-col gap-3">
          {right.map((c, i) => {
            const done = matched.has(c.e);
            return (
              <button
                key={c.id}
                onClick={() => onRight(i)}
                disabled={done}
                className={`w-20 h-20 rounded-2xl shadow-lg flex items-center justify-center text-5xl game-tile ${done ? 'opacity-40' : 'bg-white/85'}`}
              >
                {c.e}
              </button>
            );
          })}
        </div>
      </div>
    </GameShell>
  );
}
