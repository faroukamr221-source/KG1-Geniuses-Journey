import type { PaddleConfig } from './paddleTypes';

declare global {
  interface Window {
    Paddle?: {
      Initialize: (cfg: PaddleConfig) => void;
      Checkout: {
        open: (opts: {
          settings?: { locale?: string; theme?: string; displayMode?: string };
          items?: { priceId: string; quantity?: number }[];
          customData?: Record<string, unknown>;
        }) => void;
      };
    };
  }
}

let loading: Promise<void> | null = null;

function loadScript(): Promise<void> {
  if (window.Paddle) return Promise.resolve();
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('paddle-load-failed'));
    document.head.appendChild(s);
  });
  return loading;
}

export async function openPaddleCheckout(opts: {
  sellerId: string;
  clientToken: string;
  priceId: string;
  env: 'sandbox' | 'production';
  onSuccess: () => void;
}) {
  await loadScript();
  const Paddle = window.Paddle;
  if (!Paddle) throw new Error('paddle-missing');

  Paddle.Initialize({
    seller: Number(opts.sellerId),
    token: opts.clientToken,
    environment: opts.env === 'sandbox' ? 'sandbox' : 'production',
    eventCallback: (ev: { name?: string; data?: { status?: string } }) => {
      if (ev.name === 'checkout.completed' || ev.name === 'checkout.closed' && ev.data?.status === 'completed') {
        opts.onSuccess();
      }
    },
  });

  Paddle.Checkout.open({
    settings: { locale: 'ar', theme: 'light', displayMode: 'overlay' },
    items: [{ priceId: opts.priceId, quantity: 1 }],
  });
}
