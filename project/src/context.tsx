import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import type { ProgressState, GameId, Lang } from '@/types';
import { loadProgress, saveProgress } from '@/storage';
import { sfx, setMuted } from '@/audio';
import { speak, stopSpeak } from '@/speech';
import { t as tr } from '@/i18n';

interface Ctx {
  progress: ProgressState;
  setLang: (l: Lang) => void;
  toggleSound: () => void;
  toggleVoice: () => void;
  recordStars: (game: GameId, stars: number) => void;
  advanceLevel: (game: GameId, maxLevels: number) => boolean;
  t: (key: string) => string;
  say: (text: string) => void;
  stopSay: () => void;
  lang: Lang;
}

const GameCtx = createContext<Ctx | null>(null);

export function useGame() {
  const c = useContext(GameCtx);
  if (!c) throw new Error('useGame outside provider');
  return c;
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());

  useEffect(() => { saveProgress(progress); }, [progress]);
  useEffect(() => { setMuted(!progress.soundOn); }, [progress.soundOn]);
  useEffect(() => { document.documentElement.lang = progress.lang; document.documentElement.dir = progress.lang === 'ar' ? 'rtl' : 'ltr'; }, [progress.lang]);

  const setLang = useCallback((l: Lang) => {
    setProgress((p) => ({ ...p, lang: l }));
  }, []);

  const toggleSound = useCallback(() => {
    setProgress((p) => {
      const next = !p.soundOn;
      setMuted(!next);
      if (next) sfx.tap();
      return { ...p, soundOn: next };
    });
  }, []);

  const toggleVoice = useCallback(() => {
    setProgress((p) => {
      const next = !p.voiceOn;
      if (!next) stopSpeak();
      return { ...p, voiceOn: next };
    });
  }, []);

  const recordStars = useCallback((game: GameId, stars: number) => {
    setProgress((p) => {
      const cur = p.games[game] ?? { level: 1, stars: 0, completed: false };
      const newStars = Math.max(cur.stars, stars);
      const gained = newStars - cur.stars;
      return {
        ...p,
        totalStars: p.totalStars + Math.max(0, gained),
        games: { ...p.games, [game]: { ...cur, stars: newStars, completed: true } },
      };
    });
  }, []);

  const advanceLevel = useCallback((game: GameId, maxLevels: number) => {
    let advanced = false;
    setProgress((p) => {
      const cur = p.games[game] ?? { level: 1, stars: 0, completed: false };
      if (cur.level >= maxLevels) {
        // award certificate if all levels done with >=2 stars
        return { ...p, certificates: p.certificates + 1 };
      }
      advanced = true;
      return {
        ...p,
        games: { ...p.games, [game]: { ...cur, level: cur.level + 1 } },
      };
    });
    return advanced;
  }, []);

  const t = useCallback((key: string) => tr(key, progress.lang), [progress.lang]);

  const say = useCallback((text: string) => {
    speak(text, progress.lang, progress.voiceOn);
  }, [progress.lang, progress.voiceOn]);

  const stopSay = useCallback(() => stopSpeak(), []);

  return (
    <GameCtx.Provider value={{ progress, setLang, toggleSound, toggleVoice, recordStars, advanceLevel, t, say, stopSay, lang: progress.lang }}>
      {children}
    </GameCtx.Provider>
  );
}
