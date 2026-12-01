import { useState, useMemo, useCallback } from 'react';
import { GameShell } from '@/components/GameShell';
import { useGame } from '@/context';
import { sfx } from '@/audio';

const SHAPES = [
  { key: 's_circle', svg: <circle cx="50" cy="50" r="38" /> },
  { key: 's_square', svg: <rect x="16" y="16" width="68" height="68" rx="6" /> },
  { key: 's_triangle', svg: <polygon points="50,12 88,84 12,84" /> },
  { key: 's_star', svg: <polygon points="50,8 61,38 94,38 67,58 78,90 50,70 22,90 33,58 6,38 39,38" /> },
  { key: 's_heart', svg: <path d="M50 84 C18 60 18 28 38 28 C48 28 50 38 50 38 C50 38 52 28 62 28 C82 28 82 60 50 84 Z" /> },
  { key: 's_diamond', svg: <polygon points="50,10 88,50 50,90 12,50" /> },
];

const COLORS = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

function ShapeIcon({ shape, color, size = 90 }: { shape: number; color: string; size?: number }) {
  const s = SHAPES[shape];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <g fill={color} stroke="rgba(0,0,0,0.15)" strokeWidth="2">
        {s.svg}
      </g>
    </svg>
  );
}

interface Props { level: number; maxLevels: number; onHome: () => void; onResult: (s: number) => void; }

export function ShapesGame({ level, maxLevels, onHome, onResult }: Props) {
  const { t, say } = useGame();
  const [mistakes, setMistakes] = useState(0);
  const [success, setSuccess] = useState(false);

  const puzzle = useMemo(() => {
    const targetShape = Math.floor(Math.random() * SHAPES.length);
    const targetColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    // choices: target + 2 distractors (different shape)
    const distractors = new Set<number>([targetShape]);
    while (distractors.size < 3) distractors.add(Math.floor(Math.random() * SHAPES.length));
    const choices = Array.from(distractors).sort(() => Math.random() - 0.5);
    // vary color of distractors based on level
    return { targetShape, targetColor, choices };
  }, [level]);

  const instruction = t('ins_shapes');

  const pick = useCallback((shapeIdx: number) => {
    if (success) return;
    if (shapeIdx === puzzle.targetShape) {
      sfx.correct();
      say(`${t('correct')} ${t(SHAPES[shapeIdx].key)}`);
      setSuccess(true);
    } else {
      sfx.wrong();
      setMistakes((m) => m + 1);
      say(t('m_trynear'));
    }
  }, [success, puzzle, say, t]);

  return (
    <GameShell
      level={level} maxLevels={maxLevels} title={t('shapes')}
      instruction={instruction} onHome={onHome} onResult={onResult} mistakes={mistakes} success={success}
    >
      <div className="flex flex-col items-center gap-6">
        <div className="bg-white/80 rounded-3xl p-4 shadow-lg">
          <ShapeIcon shape={puzzle.targetShape} color={puzzle.targetColor} size={120} />
        </div>
        <div className="flex gap-4 flex-wrap justify-center">
          {puzzle.choices.map((idx) => (
            <button
              key={idx}
              onClick={() => pick(idx)}
              className="bg-white/80 rounded-2xl p-2 shadow game-tile"
            >
              <ShapeIcon shape={idx} color={puzzle.targetColor} size={80} />
            </button>
          ))}
        </div>
      </div>
    </GameShell>
  );
}
