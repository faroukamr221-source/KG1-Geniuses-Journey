import { useEffect, useState } from 'react';
import { Mascot } from '@/components/Mascot';
import { TopBar } from '@/components/TopBar';
import { useGame } from '@/context';
import { sfx } from '@/audio';
import { openPaddleCheckout } from '@/paddle';
import { PADDLE_SELLER_ID, PADDLE_CLIENT_TOKEN, PADDLE_PRICE_ID, PADDLE_ENV, PRICE_LABEL } from '@/paddleConfig';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function Paywall({ onPaid }: { onPaid: () => void }) {
  const { t } = useGame();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [installEvt, setInstallEvt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const h = (e: Event) => { e.preventDefault(); setInstallEvt(e as BeforeInstallPromptEvent); };
    window.addEventListener('beforeinstallprompt', h);
    window.addEventListener('appinstalled', () => setInstalled(true));
    return () => window.removeEventListener('beforeinstallprompt', h);
  }, []);

  const pay = async () => {
    setErr('');
    if (!PADDLE_SELLER_ID || !PADDLE_CLIENT_TOKEN) {
      setErr(t('pw_config_missing'));
      return;
    }
    setBusy(true);
    try {
      await openPaddleCheckout({
        sellerId: PADDLE_SELLER_ID,
        clientToken: PADDLE_CLIENT_TOKEN,
        priceId: PADDLE_PRICE_ID,
        env: PADDLE_ENV,
        onSuccess: () => { sfx.bell(); onPaid(); },
      });
    } catch {
      setErr(t('pw_pay_failed'));
    } finally {
      setBusy(false);
    }
  };

  const install = async () => {
    if (!installEvt) return;
    await installEvt.prompt();
    const choice = await installEvt.userChoice;
    if (choice.outcome === 'accepted') setInstalled(true);
    setInstallEvt(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-200 via-sky-100 to-amber-100 flex flex-col">
      <TopBar showHome={false} />
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="card-soft p-6 w-full max-w-sm text-center">
          <div className="flex justify-center mb-2">
            <Mascot mood="excited" size={110} />
          </div>
          <h1 className="font-display font-extrabold text-2xl text-primary-700 tex-shadow">{t('appName')}</h1>
          <p className="font-display font-bold text-accent-600">{t('appSub')}</p>

          <div className="my-4 bg-accent-50 border-2 border-accent-200 rounded-2xl p-4">
            <p className="font-display font-extrabold text-3xl text-accent-600">{PRICE_LABEL}</p>
            <p className="text-xs text-gray-600 mt-1">{t('pw_one_time')}</p>
          </div>

          <ul className="text-sm text-gray-700 text-start space-y-2 my-4 font-body">
            <li>✅ {t('pw_feature_1')}</li>
            <li>✅ {t('pw_feature_2')}</li>
            <li>✅ {t('pw_feature_3')}</li>
            <li>✅ {t('pw_feature_4')}</li>
          </ul>

          <button
            onClick={pay}
            disabled={busy}
            className="btn-3d bg-mint-500 w-full py-3 text-lg mb-2 disabled:opacity-60"
          >
            {busy ? t('pw_please_wait') : `${t('pw_pay_now')} ${PRICE_LABEL}`}
          </button>

          <button
            onClick={install}
            disabled={!installEvt || installed}
            className="btn-3d bg-sky2-500 w-full py-2 text-sm mb-2 disabled:opacity-50"
          >
            {installed ? t('pw_installed') : t('pw_install')}
          </button>

          {err && <p className="text-coral-500 text-sm font-body mt-2">{err}</p>}

          <p className="text-[11px] text-gray-500 mt-3 font-body">{t('pw_secure_note')}</p>
        </div>
      </div>
    </div>
  );
}
