import { useEffect } from 'react';
import { Mascot } from '@/components/Mascot';
import { Stars, Confetti } from '@/components/Feedback';
import { useGame } from '@/context';
import { sfx } from '@/audio';

interface ResultProps {
  stars: number;
  message: string;
  onNext: () => void;
  onReplay: () => void;
  hasNext: boolean;
  nextLabel: string;
  replayLabel: string;
}

export function ResultScreen({ stars, message, onNext, onReplay, hasNext, nextLabel, replayLabel }: ResultProps) {
  const { t } = useGame();

  useEffect(() => {
    if (stars >= 2) sfx.applause();
    sfx.star();
  }, [stars]);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      {stars >= 2 && <Confetti />}
      <div className="card-soft p-6 w-full max-w-sm text-center animate-pop">
        <div className="flex justify-center mb-2">
          <Mascot mood="cheer" size={110} speaking />
        </div>
        <h3 className="font-display font-extrabold text-2xl text-primary-700 tex-shadow mb-3">
          {stars >= 2 ? t('youWon') : t('great')}
        </h3>
        <p className="font-body text-gray-700 mb-4 text-lg">{message}</p>
        <div className="my-4">
          <Stars count={stars} size={48} animate />
        </div>
        <div className="flex flex-col gap-3 mt-2">
          {hasNext && (
            <button onClick={onNext} className="btn-3d bg-mint-500 py-3 text-lg">{nextLabel}</button>
          )}
          <button onClick={onReplay} className="btn-3d bg-sky2-500 py-3 text-lg">{replayLabel}</button>
        </div>
      </div>
    </div>
  );
}
