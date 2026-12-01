import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { GameShell } from '@/components/GameShell';
import { useGame } from '@/context';
import { sfx } from '@/audio';

interface Props { level: number; maxLevels: number; onHome: () => void; onResult: (s: number) => void; }

// Grid maze: child taps adjacent cells to move the star from start to treasure.
// 0 = path, 1 = wall. Generate a simple maze sized to level.
export function MazeGame({ level, maxLevels, onHome, onResult }: Props) {
  const { t, say } = useGame();
  const [mistakes, setMistakes] = useState(0);
  const [success, setSuccess] = useState(false);
  const [pos, setPos] = useState({ r: 0, c: 0 });

  const size = Math.min(7, 4 + level); // 5..7

  const maze = useMemo(() => {
    // generate a random walk maze with guaranteed path
    const N = size;
    const grid: number[][] = Array.from({ length: N }).map(() => Array(N).fill(1));
    // simple: carve a random path from (0,0) to (N-1,N-1)
    let r = 0, c = 0;
    grid[r][c] = 0;
    while (r < N - 1 || c < N - 1) {
      if (Math.random() < 0.5 && r < N - 1) r++;
      else if (c < N - 1) c++;
      else if (r < N - 1) r++;
      grid[r][c] = 0;
    }
    // add extra openings for easier play
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      if (grid[i][j] === 1 && Math.random() < 0.25) grid[i][j] = 0;
    }
    // ensure start/end open
    grid[0][0] = 0;
    grid[N - 1][N - 1] = 0;
    return grid;
  }, [level, size]);

  useEffect(() => { setPos({ r: 0, c: 0 }); }, [level]);

  const goal = { r: size - 1, c: size - 1 };

  useEffect(() => {
    if (pos.r === goal.r && pos.c === goal.c && !success) {
      sfx.win();
      say(t('m_levelcomplete'));
      setSuccess(true);
    }
  }, [pos, goal, success, say, t]);

  const move = useCallback((r: number, c: number) => {
    if (success) return;
    if (r < 0 || c < 0 || r >= size || c >= size) return;
    if (maze[r][c] === 1) {
      sfx.wrong();
      setMistakes((m) => m + 1);
      return;
    }
    // only adjacent moves
    const dr = Math.abs(r - pos.r);
    const dc = Math.abs(c - pos.c);
    if (dr + dc !== 1) return;
    sfx.tick();
    setPos({ r, c });
  }, [success, maze, pos, size]);

  // touch swipe support
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => { const t = e.touches[0]; touchStart.current = { x: t.clientX, y: t.clientY }; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    if (Math.abs(dx) < 20 && Math.abs(dy) < 20) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      // RTL: swipe left = move right (c+1) in grid; but keep intuitive: swipe direction = move direction
      move(pos.r, pos.c + (dx > 0 ? 1 : -1));
    } else {
      move(pos.r + (dy > 0 ? 1 : -1), pos.c);
    }
    touchStart.current = null;
  };

  return (
    <GameShell
      level={level} maxLevels={maxLevels} title={t('maze')}
      instruction={t('ins_maze')} onHome={onHome} onResult={onResult} mistakes={mistakes} success={success}
    >
      <div className="flex flex-col items-center gap-3">
        <div
          className="grid gap-1 bg-white/70 rounded-3xl p-2 shadow-lg touch-none"
          style={{ gridTemplateColumns: `repeat(${size}, minmax(0,1fr))` }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {maze.map((row, r) =>
            row.map((cell, c) => {
              const isPos = pos.r === r && pos.c === c;
              const isGoal = goal.r === r && goal.c === c;
              const isPath = cell === 0;
              return (
                <button
                  key={`${r}-${c}`}
                  onClick={() => isPath && move(r, c)}
                  className={`w-9 h-9 sm:w-11 sm:h-11 rounded-lg flex items-center justify-center text-lg ${
                    !isPath ? 'bg-primary-700' : 'bg-mint-100'
                  } ${isPos ? 'ring-4 ring-accent-400' : ''}`}
                >
                  {isPos ? '⭐' : isGoal ? '🎁' : isPath ? '' : ''}
                </button>
              );
            })
          )}
        </div>
        <p className="text-xs text-gray-500">{t('ins_maze')}</p>
      </div>
    </GameShell>
  );
}
