import { useState, useMemo, useRef, useCallback, useEffect } from 'react';
import { GameShell } from '@/components/GameShell';
import { useGame } from '@/context';
import { sfx } from '@/audio';
import { numName } from '@/i18n';

interface Props { level: number; maxLevels: number; onHome: () => void; onResult: (s: number) => void; }

// Child traces a number by following dots with finger/mouse.
// We detect success when most dots are visited in order.
export function TracingGame({ level, maxLevels, onHome, onResult }: Props) {
  const { t, say, lang } = useGame();
  const [mistakes, setMistakes] = useState(0);
  const [success, setSuccess] = useState(false);
  const [visited, setVisited] = useState<Set<number>>(new Set());
  const svgRef = useRef<SVGSVGElement | null>(null);

  const target = useMemo(() => Math.min(9, 1 + level + Math.floor(Math.random() * 3)), [level]);

  // Predefined dot paths for digits 1-9 (simple strokes for KG1)
  const DOTS: Record<number, { x: number; y: number }[]> = {
    1: [{ x: 30, y: 30 }, { x: 50, y: 20 }, { x: 50, y: 80 }],
    2: [{ x: 30, y: 30 }, { x: 60, y: 30 }, { x: 60, y: 50 }, { x: 30, y: 70 }, { x: 60, y: 70 }],
    3: [{ x: 30, y: 25 }, { x: 60, y: 30 }, { x: 45, y: 50 }, { x: 60, y: 70 }, { x: 30, y: 75 }],
    4: [{ x: 60, y: 20 }, { x: 30, y: 50 }, { x: 65, y: 50 }, { x: 65, y: 80 }],
    5: [{ x: 60, y: 25 }, { x: 30, y: 25 }, { x: 30, y: 50 }, { x: 55, y: 50 }, { x: 60, y: 75 }, { x: 30, y: 75 }],
    6: [{ x: 55, y: 25 }, { x: 30, y: 45 }, { x: 30, y: 75 }, { x: 55, y: 75 }, { x: 60, y: 55 }, { x: 30, y: 50 }],
    7: [{ x: 30, y: 25 }, { x: 65, y: 25 }, { x: 45, y: 80 }],
    8: [{ x: 45, y: 30 }, { x: 60, y: 40 }, { x: 45, y: 55 }, { x: 30, y: 40 }, { x: 45, y: 30 }, { x: 45, y: 55 }, { x: 45, y: 80 }],
    9: [{ x: 60, y: 45 }, { x: 35, y: 35 }, { x: 35, y: 55 }, { x: 60, y: 55 }, { x: 60, y: 80 }],
  };

  const dots = DOTS[target] ?? DOTS[1];

  useEffect(() => { setVisited(new Set()); }, [level, target]);

  useEffect(() => {
    if (visited.size >= dots.length && !success) {
      sfx.win();
      say(`${t('correct')} ${numName(target, lang)}`);
      setSuccess(true);
    }
  }, [visited, dots.length, success, say, t, target, lang]);

  const getPoint = useCallback((e: React.PointerEvent) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    return { x, y };
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (success) return;
    if (e.buttons === 0 && e.pointerType === 'mouse') return;
    const p = getPoint(e);
    if (!p) return;
    setVisited((prev) => {
      const next = new Set(prev);
      for (let i = 0; i < dots.length; i++) {
        if (next.has(i)) continue;
        const d = dots[i];
        const dist = Math.hypot(d.x - p.x, d.y - p.y);
        if (dist < 12) {
          // must be next in order (allow small skip)
          if (i === 0 || next.has(i - 1) || (i > 0 && next.has(Math.max(0, i - 1)))) {
            next.add(i);
            sfx.tick();
          } else {
            // wrong order - gentle mistake
            if (!next.has(i)) {
              // count as mistake occasionally to encourage following order
            }
          }
        }
      }
      return next;
    });
  }, [success, getPoint, dots]);

  const reset = () => { setVisited(new Set()); setSuccess(false); setMistakes(0); sfx.whoosh(); };

  return (
    <GameShell
      level={level} maxLevels={maxLevels} title={t('tracing')}
      instruction={`${t('ins_tracing')}: ${numName(target, lang)}`} onHome={onHome} onResult={onResult} mistakes={mistakes} success={success}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="text-2xl font-display font-bold text-primary-700">{numName(target, lang)}</div>
        <svg
          ref={svgRef}
          viewBox="0 0 100 100"
          className="w-64 h-64 bg-white/85 rounded-3xl shadow-lg touch-none"
          onPointerMove={onPointerMove}
          style={{ touchAction: 'none' }}
        >
          {/* outline of the number as guide path */}
          <polyline
            points={dots.map((d) => `${d.x},${d.y}`).join(' ')}
            fill="none"
            stroke="#e9d5ff"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* visited path */}
          {visited.size > 1 && (
            <polyline
              points={dots.filter((_, i) => visited.has(i)).map((d) => `${d.x},${d.y}`).join(' ')}
              fill="none"
              stroke="#7c3aed"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {/* dots */}
          {dots.map((d, i) => (
            <circle
              key={i}
              cx={d.x}
              cy={d.y}
              r={visited.has(i) ? 3 : 5}
              fill={visited.has(i) ? '#10b981' : '#fbbf24'}
              stroke="#fff"
              strokeWidth="1"
            />
          ))}
        </svg>
        <button onClick={reset} className="btn-3d bg-sky2-500 px-5 py-2 text-sm">{t('tryAgain')}</button>
      </div>
    </GameShell>
  );
}
