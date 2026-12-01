import { useState, useCallback } from 'react';
import { GameProvider, useGame } from '@/context';
import { NavProvider } from '@/navContext';
import { Home, GAMES } from '@/components/Home';
import { Paywall } from '@/components/Paywall';
import { isPaid, markPaid } from '@/payment';
import type { GameId } from '@/types';
import { sfx } from '@/audio';

import { CountingGame } from '@/games/CountingGame';
import { ShapesGame } from '@/games/ShapesGame';
import { ColorsGame } from '@/games/ColorsGame';
import { MemoryGame } from '@/games/MemoryGame';
import { PatternsGame } from '@/games/PatternsGame';
import { MazeGame } from '@/games/MazeGame';
import { DifferenceGame } from '@/games/DifferenceGame';
import { MatchingGame } from '@/games/MatchingGame';
import { SizeGame } from '@/games/SizeGame';
import { NumberOrderGame } from '@/games/NumberOrderGame';
import { TracingGame } from '@/games/TracingGame';

function Shell() {
  const { progress, recordStars, advanceLevel } = useGame();
  const [active, setActive] = useState<GameId | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [paid, setPaid] = useState(() => isPaid());

  const goHome = useCallback(() => { sfx.whoosh(); setActive(null); }, []);

  const handleResult = useCallback((game: GameId, stars: number) => {
    recordStars(game, stars);
  }, [recordStars]);

  const handleNext = useCallback((game: GameId, maxLevels: number) => {
    sfx.levelup();
    advanceLevel(game, maxLevels);
    setAttempt((a) => a + 1);
  }, [advanceLevel]);

  const handleReplay = useCallback(() => {
    setAttempt((a) => a + 1);
  }, []);

  if (!paid) return <Paywall onPaid={() => { markPaid(); setPaid(true); }} />;

  if (!active) return <Home onPick={(id) => { setAttempt(0); setActive(id); }} />;

  const meta = GAMES.find((g) => g.id === active)!;
  const lvl = progress.games[active]?.level ?? 1;
  const nav = {
    onNext: () => handleNext(active, meta.levels),
    onReplay: handleReplay,
  };
  const common = {
    key: attempt,
    level: lvl,
    maxLevels: meta.levels,
    onHome: goHome,
    onResult: (s: number) => handleResult(active, s),
  };

  const game = (() => {
    switch (active) {
      case 'counting': return <CountingGame {...common} />;
      case 'shapes': return <ShapesGame {...common} />;
      case 'colors': return <ColorsGame {...common} />;
      case 'memory': return <MemoryGame {...common} />;
      case 'patterns': return <PatternsGame {...common} />;
      case 'maze': return <MazeGame {...common} />;
      case 'difference': return <DifferenceGame {...common} />;
      case 'matching': return <MatchingGame {...common} />;
      case 'size': return <SizeGame {...common} />;
      case 'numberOrder': return <NumberOrderGame {...common} />;
      case 'tracing': return <TracingGame {...common} />;
      default: return <Home onPick={(id) => { setAttempt(0); setActive(id); }} />;
    }
  })();

  return <NavProvider value={nav}>{game}</NavProvider>;
}

export default function App() {
  return (
    <GameProvider>
      <Shell />
    </GameProvider>
  );
}
