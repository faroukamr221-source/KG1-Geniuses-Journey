// Paddle payment configuration.
// Fill in your values from the Paddle dashboard:
// - SELLER_ID: Paddle > Paddle Accounting > Seller ID (number, e.g. 123456)
// - CLIENT_TOKEN: Paddle > Developer tools > Authentication > Client-side tokens
// - ENVIRONMENT: 'sandbox' for testing, 'production' for real payments
export const PADDLE_SELLER_ID = import.meta.env.VITE_PADDLE_SELLER_ID ?? '488080';
export const PADDLE_CLIENT_TOKEN = import.meta.env.VITE_PADDLE_CLIENT_TOKEN ?? 'live_632991bb3c15fae51b725e3d4b4';
export const PADDLE_PRICE_ID = import.meta.env.VITE_PADDLE_PRICE_ID ?? 'pri_01m8qbfhxvh7tfdahm979nqqag';
export const PADDLE_ENV = (import.meta.env.VITE_PADDLE_ENV ?? 'production') as 'sandbox' | 'production';
export const PRICE_LABEL = '3$';
