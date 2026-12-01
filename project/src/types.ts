export type Lang = 'ar' | 'en';

export type GameId =
  | 'counting'
  | 'shapes'
  | 'colors'
  | 'memory'
  | 'patterns'
  | 'maze'
  | 'difference'
  | 'matching'
  | 'size'
  | 'numberOrder'
  | 'tracing';

export interface GameProgress {
  level: number;
  stars: number; // 0..3
  completed: boolean;
}

export interface ProgressState {
  games: Record<string, GameProgress>;
  totalStars: number;
  childName: string;
  lang: Lang;
  soundOn: boolean;
  voiceOn: boolean;
  certificates: number;
}

export interface GameMeta {
  id: GameId;
  emoji: string;
  color: string;
  levels: number;
}
