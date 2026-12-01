import { Volume2, VolumeX, Languages, Home, RotateCcw } from 'lucide-react';
import { useGame } from '@/context';

export function TopBar({ onHome, showHome = true, title }: { onHome?: () => void; showHome?: boolean; title?: string }) {
  const { progress, toggleSound, toggleVoice, setLang, t } = useGame();
  return (
    <div className="flex items-center justify-between gap-2 px-3 py-2 max-w-3xl mx-auto w-full">
      <div className="flex items-center gap-2">
        {showHome && onHome && (
          <button onClick={onHome} className="btn-3d bg-primary-600 px-3 py-2 text-sm" aria-label={t('home')}>
            <Home size={20} />
          </button>
        )}
        {title && <h2 className="font-display font-extrabold text-primary-800 text-lg tex-shadow">{title}</h2>}
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={toggleSound}
          className={`btn-3d ${progress.soundOn ? 'bg-mint-500' : 'bg-gray-400'} px-3 py-2 text-sm`}
          aria-label={t('sound')}
        >
          {progress.soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
        <button
          onClick={toggleVoice}
          className={`btn-3d ${progress.voiceOn ? 'bg-sky2-500' : 'bg-gray-400'} px-3 py-2 text-sm`}
          aria-label={t('voice')}
        >
          <span className="text-base font-extrabold">{progress.voiceOn ? '🔊' : '🔇'}</span>
        </button>
        <button
          onClick={() => setLang(progress.lang === 'ar' ? 'en' : 'ar')}
          className="btn-3d bg-accent-500 px-3 py-2 text-sm flex items-center gap-1"
          aria-label={t('language')}
        >
          <Languages size={18} />
          <span className="text-xs">{progress.lang === 'ar' ? 'EN' : 'ع'}</span>
        </button>
      </div>
    </div>
  );
}

export function ReplayButton({ onClick }: { onClick: () => void }) {
  const { t } = useGame();
  return (
    <button onClick={onClick} className="btn-3d bg-pink2-500 px-4 py-2 text-sm flex items-center gap-1" aria-label={t('listenAgain')}>
      <RotateCcw size={16} />
      <span>{t('listenAgain')}</span>
    </button>
  );
}
