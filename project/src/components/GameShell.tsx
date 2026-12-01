import { useState, useEffect, useCallback, useRef, ReactNode } from 'react';
import { Mascot } from '@/components/Mascot';
import { TopBar, ReplayButton } from '@/components/TopBar';
import { ResultScreen } from '@/components/ResultScreen';
import { useGame } from '@/context';
import { useNav } from '@/navContext';
import { sfx } from '@/audio';

export interface GameShellProps {
  level: number;
  maxLevels: number;
  title: string;
  instruction: string;
  onHome: () => void;
  onResult: (stars: number) => void;
  children: ReactNode;
  mistakes: number;
  success: boolean;
}

export function GameShell({ level, maxLevels, title, instruction, onHome, onResult, children, mistakes, success }: GameShellProps) {
  const { t, say, stopSay } = useGame();
  const { onNext, onReplay } = useNav();
  const [showResult, setShowResult] = useState(false);
  const [stars, setStars] = useState(0);
  const firedRef = useRef(false);

  const speakInstruction = useCallback(() => { say(instruction); }, [instruction, say]);

  useEffect(() => {
    const tm = setTimeout(() => speakInstruction(), 400);
    return () => { clearTimeout(tm); stopSay(); };
  }, [speakInstruction, stopSay]);

  useEffect(() => {
    if (success && !firedRef.current) {
      firedRef.current = true;
      const earned = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      setStars(earned);
      sfx.win();
      setShowResult(true);
      onResult(earned);
    }
  }, [success, mistakes, onResult]);

  const handleNext = () => {
    sfx.tap();
    setShowResult(false);
    onNext();
  };

  const handleReplay = () => {
    sfx.tap();
    setShowResult(false);
    onReplay();
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-100 via-purple-50 to-amber-50">
      <TopBar onHome={onHome} title={`${title} - ${t('level')} ${level}/${maxLevels}`} />
      <div className="flex items-start justify-between gap-2 px-3 max-w-3xl mx-auto w-full mt-1">
        <div className="flex items-center gap-2 bg-white/70 rounded-2xl px-3 py-2 shadow">
          <Mascot mood="happy" size={48} />
          <span className="font-body text-sm text-primary-800 max-w-[200px]">{instruction}</span>
        </div>
        <ReplayButton onClick={speakInstruction} />
      </div>
      <div className="flex-1 flex items-center justify-center p-3">
        <div className="w-full max-w-2xl">{children}</div>
      </div>
      {showResult && (
        <ResultScreen
          stars={stars}
          message={stars >= 2 ? t('m_allcomplete') : t('m_keepgoing')}
          onNext={handleNext}
          onReplay={handleReplay}
          hasNext={level < maxLevels}
          nextLabel={t('nextLevel')}
          replayLabel={t('playAgain')}
        />
      )}
    </div>
  );
}
