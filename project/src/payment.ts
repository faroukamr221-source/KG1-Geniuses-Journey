const KEY = 'fursan-kg1-paid-v1';

export function isPaid(): boolean {
  try {
    return localStorage.getItem(KEY) === 'yes';
  } catch {
    return false;
  }
}

export function markPaid() {
  try {
    localStorage.setItem(KEY, 'yes');
  } catch {
    /* ignore */
  }
}
