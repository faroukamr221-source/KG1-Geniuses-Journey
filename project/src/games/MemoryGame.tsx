import { useState, useEffect, useCallback } from 'react';
import { GameShell } from '@/components/GameShell';
import { useGame } from '@/context';
import { sfx } from '@/audio';

const EMOJIS = ['🍎', '🎈', '⭐', '🐟', '🌸', '🍓', '🦋', '🐠', '🍒', '🍪', '🚗', '🦄'];

interface Card { id: number; emoji: string; matched: boolean; }

interface Props { level: number; maxLevels: number; onHome: () => void; onResult: (s: number) => void; }

export function MemoryGame({ level, maxLevels, onHome, onResult }: Props) {
  const { t, say } = useGame();
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [success, setSuccess] = useState(false);
  const [locked, setLocked] = useState(false);

  // pairs count grows with level
  const pairs = Math.min(6, 2 + level); // 3..6 pairs

  const build = useCallback(() => {
    const pool = [...EMOJIS].sort(() => Math.random() - 0.5).slice(0, pairs);
    const deck = [...pool, ...pool]
      .sort(() => Math.random() - 0.5)
      .map((emoji, i) => ({ id: i, emoji, matched: false }));
    setCards(deck);
    setFlipped([]);
    setSuccess(false);
    setMistakes(0);
    setLocked(false);
  }, [pairs]);

  useEffect(() => { build(); }, [build]);

  const allMatched = cards.length > 0 && cards.every((c) => c.matched);
  useEffect(() => {
    if (allMatched && !success) {
      sfx.win();
      say(t('m_levelcomplete'));
      setSuccess(true);
    }
  }, [allMatched, success, say, t]);

  const flip = useCallback((idx: number) => {
    if (locked || success) return;
    const card = cards[idx];
    if (card.matched) return;
    if (flipped.includes(idx)) return;
    sfx.tap();
    const nf = [...flipped, idx];
    setFlipped(nf);
    if (nf.length === 2) {
      setLocked(true);
      const [a, b] = nf;
      if (cards[a].emoji === cards[b].emoji) {
        setTimeout(() => {
          setCards((prev) => prev.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c)));
          sfx.correct();
          setFlipped([]);
          setLocked(false);
        }, 500);
      } else {
        setMistakes((m) => m + 1);
        sfx.wrong();
        setTimeout(() => { setFlipped([]); setLocked(false); }, 900);
      }
    }
  }, [cards, flipped, locked, success]);

  const gridCols = cards.length <= 6 ? 3 : cards.length <= 8 ? 4 : 4;

  return (
    <GameShell
      level={level} maxLevels={maxLevels} title={t('memory')}
      instruction={t('ins_memory')} onHome={onHome} onResult={onResult} mistakes={mistakes} success={success}
    >
      <div className="flex flex-col items-center gap-4">
        <div className={`grid gap-2 sm:gap-3`} style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0,1fr))` }}>
          {cards.map((c, i) => {
            const show = c.matched || flipped.includes(i);
            return (
              <button
                key={c.id}
                onClick={() => flip(i)}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl shadow-lg flex items-center justify-center text-4xl transition-all duration-300"
                style={{
                  background: show ? '#fff' : 'linear-gradient(135deg,#8b5cf6,#6d28d9)',
                  transform: show ? 'rotateY(0deg)' : 'rotateY(0deg)',
                }}
              >
                {show ? c.emoji : <span className="text-white text-2xl">؟</span>}
              </button>
            );
          })}
        </div>
      </div>
    </GameShell>
  );
}
