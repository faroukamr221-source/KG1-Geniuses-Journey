import { useState, useMemo, useCallback } from 'react';
import { GameShell } from '@/components/GameShell';
import { useGame } from '@/context';
import { sfx } from '@/audio';

const COLORS: { key: string; hex: string }[] = [
  { key: 'c_red', hex: '#ef4444' },
  { key: 'c_blue', hex: '#3b82f6' },
  { key: 'c_green', hex: '#10b981' },
  { key: 'c_yellow', hex: '#f59e0b' },
  { key: 'c_purple', hex: '#8b5cf6' },
  { key: 'c_orange', hex: '#f97316' },
];

interface Props { level: number; maxLevels: number; onHome: () => void; onResult: (s: number) => void; }

export function ColorsGame({ level, maxLevels, onHome, onResult }: Props) {
  const { t, say } = useGame();
  const [mistakes, setMistakes] = useState(0);
  const [success, setSuccess] = useState(false);

  const puzzle = useMemo(() => {
    const count = Math.min(6, 3 + level);
    const pool = [...COLORS].sort(() => Math.random() - 0.5).slice(0, count);
    const target = pool[Math.floor(Math.random() * pool.length)];
    return { pool, target };
  }, [level]);

  const instruction = useMemo(() => `${t('ins_colors')}: ${t(puzzle.target.key)}`, [t, puzzle.target]);

  const pick = useCallback((hex: string) => {
    if (success) return;
    if (hex === puzzle.target.hex) {
      sfx.correct();
      say(`${t('correct')} ${t(puzzle.target.key)}`);
      setSuccess(true);
    } else {
      sfx.wrong();
      setMistakes((m) => m + 1);
      say(t('m_trynear'));
    }
  }, [success, puzzle, say, t]);

  return (
    <GameShell
      level={level} maxLevels={maxLevels} title={t('colors')}
      instruction={instruction} onHome={onHome} onResult={onResult} mistakes={mistakes} success={success}
    >
      <div className="flex flex-col items-center gap-6">
        {/* Big colored shape to identify */}
        <div className="text-center">
          <p className="font-display font-bold text-lg text-primary-700 mb-3">
            {t(puzzle.target.key)}
          </p>
          <div
            className="w-32 h-32 rounded-full shadow-xl border-4 border-white mx-auto"
            style={{ background: puzzle.target.hex, animation: 'bounce2 2s ease-in-out infinite' }}
          />
        </div>
        {/* Color choices */}
        <div className="flex gap-4 flex-wrap justify-center">
          {puzzle.pool.map((c) => (
            <button
              key={c.hex}
              onClick={() => pick(c.hex)}
              className="w-20 h-20 rounded-3xl shadow-lg game-tile border-4 border-white"
              style={{ background: c.hex }}
              aria-label={t(c.key)}
            />
          ))}
        </div>
      </div>
    </GameShell>
  );
}
