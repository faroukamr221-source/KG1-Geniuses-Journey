import { useGame } from '@/context';
import { Mascot } from '@/components/Mascot';
import { TopBar } from '@/components/TopBar';
import { Stars } from '@/components/Feedback';
import { sfx } from '@/audio';
import type { GameId, GameMeta } from '@/types';
import { Trophy, Sparkles, Star as StarIcon } from 'lucide-react';

export const GAMES: GameMeta[] = [
  { id: 'counting', emoji: '🔢', color: 'from-amber-400 to-orange-500', levels: 5 },
  { id: 'shapes', emoji: '⭐', color: 'from-sky-400 to-blue-500', levels: 5 },
  { id: 'colors', emoji: '🎨', color: 'from-pink-400 to-rose-500', levels: 5 },
  { id: 'memory', emoji: '🧠', color: 'from-purple-400 to-violet-500', levels: 5 },
  { id: 'patterns', emoji: '🟦', color: 'from-emerald-400 to-teal-500', levels: 5 },
  { id: 'maze', emoji: '🌀', color: 'from-indigo-400 to-indigo-600', levels: 5 },
  { id: 'difference', emoji: '🔍', color: 'from-red-400 to-rose-500', levels: 5 },
  { id: 'matching', emoji: '🃏', color: 'from-cyan-400 to-sky-500', levels: 5 },
  { id: 'size', emoji: '🐘', color: 'from-lime-400 to-green-500', levels: 5 },
  { id: 'numberOrder', emoji: '📈', color: 'from-fuchsia-400 to-pink-500', levels: 5 },
  { id: 'tracing', emoji: '✏️', color: 'from-yellow-400 to-amber-500', levels: 5 },
];

export function Home({ onPick }: { onPick: (id: GameId) => void }) {
  const { progress, t, say } = useGame();

  const welcome = () => { sfx.bell(); say(t('m_welcome')); };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-200 via-sky-100 to-amber-100 flex flex-col">
      <TopBar showHome={false} />

      {/* Hero */}
      <div className="flex flex-col items-center text-center px-4 pt-2 pb-4">
        <button onClick={welcome} className="active:scale-95 transition" aria-label={t('m_welcome')}>
          <Mascot mood="excited" size={120} />
        </button>
        <h1 className="font-display font-extrabold text-4xl text-primary-700 tex-shadow-lg mt-1">{t('appName')}</h1>
        <p className="font-display font-bold text-xl text-accent-600 tex-shadow">{t('appSub')}</p>

        {/* Stats */}
        <div className="flex gap-3 mt-3">
          <div className="bg-white/80 rounded-2xl px-4 py-2 shadow flex items-center gap-2">
            <StarIcon className="text-accent-400 fill-accent-400" size={22} />
            <span className="font-display font-extrabold text-lg text-gray-700">{progress.totalStars}</span>
            <span className="text-xs text-gray-500">{t('totalStars')}</span>
          </div>
          <div className="bg-white/80 rounded-2xl px-4 py-2 shadow flex items-center gap-2">
            <Trophy className="text-accent-500" size={22} />
            <span className="font-display font-extrabold text-lg text-gray-700">{progress.certificates}</span>
            <span className="text-xs text-gray-500">{t('certificates')}</span>
          </div>
        </div>
      </div>

      {/* Games grid */}
      <div className="flex-1 px-3 pb-6">
        <h2 className="font-display font-extrabold text-xl text-primary-700 text-center mb-3 flex items-center justify-center gap-2">
          <Sparkles className="text-accent-400" size={20} /> {t('chooseGame')}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
          {GAMES.map((g) => {
            const p = progress.games[g.id] ?? { level: 1, stars: 0, completed: false };
            return (
              <button
                key={g.id}
                onClick={() => { sfx.pop(); onPick(g.id); }}
                className={`game-tile bg-gradient-to-br ${g.color} p-3 text-white relative overflow-hidden`}
                style={{ minHeight: 120 }}
              >
                <div className="flex flex-col items-center justify-center h-full gap-1">
                  <span className="text-4xl drop-shadow">{g.emoji}</span>
                  <span className="font-display font-bold text-sm text-center tex-shadow">{t(g.id)}</span>
                  <span className="text-[10px] bg-white/25 rounded-full px-2 py-0.5">
                    {t('level')} {p.level}/{g.levels}
                  </span>
                  <Stars count={p.stars} size={14} />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
