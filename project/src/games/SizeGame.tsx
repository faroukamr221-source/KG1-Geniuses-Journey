import { useState, useMemo, useCallback } from 'react';
import { GameShell } from '@/components/GameShell';
import { useGame } from '@/context';
import { sfx } from '@/audio';

const PAIRS: { big: string; small: string }[] = [
  { big: '🐘', small: '🐭' },
  { big: '🐳', small: '🐟' },
  { big: '🦒', small: '🐤' },
  { big: '🏠', small: '🧸' },
  { big: '🌳', small: '🌱' },
  { big: '🚛', small: '🚗' },
  { big: '🦁', small: '🐱' },
  { big: '🦛', small: '🐜' },
];

interface Props { level: number; maxLevels: number; onHome: () => void; onResult: (s: number) => void; }

export function SizeGame({ level, maxLevels, onHome, onResult }: Props) {
  const { t, say, progress } = useGame();
  const [mistakes, setMistakes] = useState(0);
  const [success, setSuccess] = useState(false);

  const { puzzle, askBig } = useMemo(() => {
    const p = PAIRS[Math.floor(Math.random() * PAIRS.length)];
    return { puzzle: p, askBig: Math.random() > 0.5 };
  }, [level]);

  const instruction = askBig
    ? (progress.lang === 'ar' ? 'اضغط على الشيء الأكبر' : 'Tap the bigger one')
    : (progress.lang === 'ar' ? 'اضغط على الشيء الأصغر' : 'Tap the smaller one');

  const pick = useCallback((which: 'big' | 'small') => {
    if (success) return;
    const correct = askBig ? 'big' : 'small';
    if (which === correct) {
      sfx.correct();
      say(t('correct'));
      setSuccess(true);
    } else {
      sfx.wrong();
      setMistakes((m) => m + 1);
      say(t('m_trynear'));
    }
  }, [success, askBig, say, t]);

  return (
    <GameShell
      level={level} maxLevels={maxLevels} title={t('size')}
      instruction={instruction} onHome={onHome} onResult={onResult} mistakes={mistakes} success={success}
    >
      <div className="flex flex-col items-center gap-8">
        <div className="flex gap-8 items-end justify-center">
          <button onClick={() => pick('big')} className="bg-white/80 rounded-3xl p-5 shadow-lg game-tile">
            <span className="text-7xl block leading-none">{puzzle.big}</span>
          </button>
          <button onClick={() => pick('small')} className="bg-white/80 rounded-3xl p-5 shadow-lg game-tile">
            <span className="text-3xl block leading-none">{puzzle.small}</span>
          </button>
        </div>
      </div>
    </GameShell>
  );
}
