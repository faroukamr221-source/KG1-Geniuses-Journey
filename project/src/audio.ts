// Sound engine using Web Audio API - no external files needed.
let ctx: AudioContext | null = null;

function ac(): AudioContext {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

type ToneOpts = { freq: number; dur?: number; type?: OscillatorType; vol?: number; delay?: number; glide?: number };

function tone({ freq, dur = 0.18, type = 'sine', vol = 0.18, delay = 0, glide }: ToneOpts) {
  try {
    const a = ac();
    const t0 = a.currentTime + delay;
    const osc = a.createOscillator();
    const gain = a.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (glide) osc.frequency.exponentialRampToValueAtTime(glide, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(a.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  } catch {
    /* ignore */
  }
}

let muted = false;
export function setMuted(m: boolean) { muted = m; }

export const sfx = {
  tap() { if (muted) return; tone({ freq: 520, dur: 0.08, type: 'triangle', vol: 0.12 }); },
  select() { if (muted) return; tone({ freq: 660, dur: 0.1, type: 'triangle', vol: 0.14 }); },
  correct() {
    if (muted) return;
    [523.25, 659.25, 783.99].forEach((f, i) => tone({ freq: f, dur: 0.18, type: 'triangle', vol: 0.16, delay: i * 0.1 }));
  },
  wrong() {
    if (muted) return;
    tone({ freq: 300, dur: 0.18, type: 'sawtooth', vol: 0.12, glide: 180 });
  },
  star() {
    if (muted) return;
    [659.25, 783.99, 880.0, 1046.5].forEach((f, i) => tone({ freq: f, dur: 0.2, type: 'triangle', vol: 0.18, delay: i * 0.12 }));
  },
  win() {
    if (muted) return;
    const seq = [523.25, 659.25, 783.99, 1046.5, 880.0, 1046.5];
    seq.forEach((f, i) => tone({ freq: f, dur: 0.22, type: 'triangle', vol: 0.2, delay: i * 0.14 }));
  },
  levelup() {
    if (muted) return;
    [392, 523.25, 659.25, 783.99].forEach((f, i) => tone({ freq: f, dur: 0.25, type: 'sine', vol: 0.2, delay: i * 0.12 }));
  },
  whoosh() { if (muted) return; tone({ freq: 400, dur: 0.2, type: 'sine', vol: 0.1, glide: 800 }); },
  pop() { if (muted) return; tone({ freq: 700, dur: 0.07, type: 'sine', vol: 0.14, glide: 1000 }); },
  applause() {
    if (muted) return;
    // simulate applause with noise bursts
    try {
      const a = ac();
      const dur = 1.6;
      const buffer = a.createBuffer(1, a.sampleRate * dur, a.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        const t = i / a.sampleRate;
        const env = Math.min(1, t / 0.1) * Math.max(0, 1 - (t - 0.1) / (dur - 0.1));
        data[i] = (Math.random() * 2 - 1) * env * 0.25 * (0.5 + 0.5 * Math.sin(t * 30));
      }
      const src = a.createBufferSource();
      const gain = a.createGain();
      gain.gain.value = 0.5;
      src.buffer = buffer;
      src.connect(gain).connect(a.destination);
      src.start();
    } catch { /* ignore */ }
  },
  tick() { if (muted) return; tone({ freq: 880, dur: 0.04, type: 'square', vol: 0.08 }); },
  bell() {
    if (muted) return;
    tone({ freq: 880, dur: 0.4, type: 'sine', vol: 0.2 });
    tone({ freq: 1318.5, dur: 0.4, type: 'sine', vol: 0.12, delay: 0.02 });
  },
};
