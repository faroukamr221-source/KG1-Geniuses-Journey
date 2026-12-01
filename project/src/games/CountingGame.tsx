import { useState, useMemo, useCallback } from 'react';
import { GameShell } from '@/components/GameShell';
import { useGame } from '@/context';
import { sfx } from '@/audio';
import { numName } from '@/i18n';

const ITEMS = ['🍎', '🎈', '⭐', '🐟', '🌸', '🍓', '🦋', '🐠', '🍒', '🍪'];

interface Props { level: number; maxLevels: number; onHome: () => void; onResult: (s: number) => void; }

export function CountingGame({ level, maxLevels, onHome, onResult }: Props) {
  const { t, say, lang } = useGame();
  const [mistakes, setMistakes] = useState(0);
  const [success, setSuccess] = useState(false);

  const target = useMemo(() => {
    // level 1: 1-3, level 2: 1-5, level 3: 1-7, level 4: 1-9, level 5: 1-10
    const caps = [3, 5, 7, 9, 10];
    const cap = caps[Math.min(level - 1, caps.length - 1)];
    return 1 + Math.floor(Math.random() * cap);
  }, [level]);

  const item = useMemo(() => ITEMS[Math.floor(Math.random() * ITEMS.length)], [level]);
  const choices = useMemo(() => {
    const set = new Set<number>([target]);
    while (set.size < 3) {
      const delta = Math.floor(Math.random() * 3) - 1;
      const c = target + delta;
      if (c >= 1 && c <= 10) set.add(c);
    }
    return Array.from(set).sort(() => Math.random() - 0.5);
  }, [target]);

  const instruction = useMemo(() => `${t('ins_counting')}`, [t]);

  const pick = useCallback((n: number) => {
    if (success) return;
    if (n === target) {
      sfx.correct();
      say(`${t('correct')} ${numName(target, lang)}`);
      setSuccess(true);
    } else {
      sfx.wrong();
      setMistakes((m) => m + 1);
      say(t('m_trynear'));
    }
  }, [success, target, say, t, lang]);

  return (
    <GameShell
      level={level} maxLevels={maxLevels} title={t('counting')}
      instruction={instruction} onHome={onHome} onResult={onResult} mistakes={mistakes} success={success}
    >
      <div className="flex flex-col items-center gap-6">
        <div className="bg-white/80 rounded-3xl p-4 shadow-inner flex flex-wrap justify-center gap-2 max-w-md">
          {Array.from({ length: target }).map((_, i) => (
            <span
              key={i}
              className="text-4xl"
              style={{ animation: `pop 0.4s ease-out ${i * 0.08}s both` }}
            >
              {item}
            </span>
          ))}
        </div>
        <div className="flex gap-3 flex-wrap justify-center">
          {choices.map((n) => (
            <button
              key={n}
              onClick={() => pick(n)}
              className="btn-3d bg-primary-600 w-20 h-20 text-4xl flex items-center justify-center"
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </GameShell>
  );
}
