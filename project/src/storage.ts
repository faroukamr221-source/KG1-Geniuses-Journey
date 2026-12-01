import type { ProgressState, GameId } from '@/types';

const KEY = 'fursan-kg1-progress-v1';

export const GAME_IDS: GameId[] = [
  'counting', 'shapes', 'colors', 'memory', 'patterns',
  'maze', 'difference', 'matching', 'size', 'numberOrder', 'tracing',
];

export function defaultProgress(): ProgressState {
  const games: ProgressState['games'] = {};
  for (const id of GAME_IDS) {
    games[id] = { level: 1, stars: 0, completed: false };
  }
  return {
    games,
    totalStars: 0,
    childName: '',
    lang: 'ar',
    soundOn: true,
    voiceOn: true,
    certificates: 0,
  };
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const base = defaultProgress();
    const games = { ...base.games, ...(parsed.games ?? {}) };
    // ensure all game ids exist
    for (const id of GAME_IDS) {
      if (!games[id]) games[id] = { level: 1, stars: 0, completed: false };
    }
    return {
      ...base,
      ...parsed,
      games,
    } as ProgressState;
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(p: ProgressState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}
