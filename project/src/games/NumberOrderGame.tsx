import { useState, useMemo, useCallback, useEffect } from 'react';
import { GameShell } from '@/components/GameShell';
import { useGame } from '@/context';
import { sfx } from '@/audio';
import { numName } from '@/i18n';

interface Props { level: number; maxLevels: number; onHome: () => void; onResult: (s: number) => void; }

// Tap numbers in ascending order. The set grows with level.
export function NumberOrderGame({ level, maxLevels, onHome, onResult }: Props) {
  const { t, say, lang } = useGame();
  const [mistakes, setMistakes] = useState(0);
  const [success, setSuccess] = useState(false);
  const [next, setNext] = useState(1);

  const max = Math.min(10, 3 + level * 2); // 5..10 (clamped)

  const tiles = useMemo(() => {
    const nums = Array.from({ length: max }).map((_, i) => i + 1);
    return nums.sort(() => Math.random() - 0.5);
  }, [level, max]);

  useEffect(() => { setNext(1); }, [level]);

  useEffect(() => {
    if (next > max && !success) {
      sfx.win();
      say(t('m_levelcomplete'));
      setSuccess(true);
    }
  }, [next, max, success, say, t]);

  const pick = useCallback((n: number) => {
    if (success) return;
    if (n === next) {
      sfx.correct();
      say(numName(n, lang));
      setNext((x) => x + 1);
    } else {
      sfx.wrong();
      setMistakes((m) => m + 1);
      say(t('m_trynear'));
    }
  }, [success, next, say, t, lang]);

  return (
    <GameShell
      level={level} maxLevels={maxLevels} title={t('numberOrder')}
      instruction={t('ins_numberOrder')} onHome={onHome} onResult={onResult} mistakes={mistakes} success={success}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="bg-white/80 rounded-2xl px-4 py-2 shadow text-primary-700 font-display font-bold">
          {t('level')} {level}: 1 → {max}
        </div>
        <div className="flex gap-3 flex-wrap justify-center max-w-md">
          {tiles.map((n) => (
            <button
              key={n}
              onClick={() => pick(n)}
              className={`btn-3d w-16 h-16 text-3xl flex items-center justify-center ${
                n < next ? 'bg-mint-400 opacity-60' : 'bg-primary-600'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </GameShell>
  );
}
