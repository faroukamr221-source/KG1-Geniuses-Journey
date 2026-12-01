import { useEffect, useRef, useState, useCallback } from 'react';
import type { Lang } from '@/types';

// Arabic speech via Web Speech API with fallback. Also used by mascot.
export function speak(text: string, lang: Lang, enabled: boolean) {
  if (!enabled) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'ar' ? 'ar-SA' : 'en-US';
    u.rate = 0.85;
    u.pitch = 1.15;
    // try to pick an Arabic voice
    const voices = window.speechSynthesis.getVoices();
    const ar = voices.find((v) => v.lang.startsWith('ar'));
    if (ar && lang === 'ar') u.voice = ar;
    window.speechSynthesis.speak(u);
  } catch { /* ignore */ }
}

export function stopSpeak() {
  try { window.speechSynthesis?.cancel(); } catch { /* ignore */ }
}

// Hook to use speech with current settings
export function useSpeech(lang: Lang, voiceOn: boolean) {
  const [speaking, setSpeaking] = useState(false);
  const ref = useRef(false);

  useEffect(() => {
    // preload voices
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }
  }, []);

  const say = useCallback((text: string) => {
    if (!voiceOn) return;
    ref.current = true;
    setSpeaking(true);
    speak(text, lang, true);
    // rough estimate
    const ms = Math.min(8000, Math.max(1500, text.length * 90));
    setTimeout(() => {
      if (ref.current) { setSpeaking(false); ref.current = false; }
    }, ms);
  }, [lang, voiceOn]);

  const stop = useCallback(() => {
    stopSpeak();
    ref.current = false;
    setSpeaking(false);
  }, []);

  return { say, stop, speaking };
}
