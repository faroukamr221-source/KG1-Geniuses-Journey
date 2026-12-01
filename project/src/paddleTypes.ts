export interface PaddleConfig {
  seller: number;
  token: string;
  environment?: 'production' | 'sandbox';
  eventCallback?: (ev: { name?: string; data?: { status?: string } }) => void;
}
