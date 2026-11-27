export type SfxKind =
  | 'click'
  | 'connect'
  | 'select'
  | 'complete'
  | 'warp'
  | 'flip'
  | 'spark'
  | 'nudge'
  | 'fanfare';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

export function playSfx(kind: SfxKind, enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const playTone = (
    freq: number,
    start: number,
    duration: number,
    gainPeak: number,
    type: OscillatorType = 'sine',
    endFreq?: number,
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
    }
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  };

  switch (kind) {
    case 'click':
      playTone(520, now, 0.07, 0.045);
      break;
    case 'select':
      playTone(640, now, 0.08, 0.045);
      break;
    case 'flip':
      playTone(460, now, 0.11, 0.04, 'triangle', 740);
      break;
    case 'warp':
      playTone(260, now, 0.28, 0.05, 'sine', 780);
      playTone(390, now + 0.05, 0.25, 0.035, 'triangle', 1040);
      break;
    case 'spark':
      playTone(660, now, 0.12, 0.05);
      playTone(880, now + 0.07, 0.18, 0.05);
      playTone(1174.66, now + 0.14, 0.24, 0.04);
      break;
    case 'nudge':
      playTone(310, now, 0.14, 0.045, 'triangle', 240);
      break;
    case 'connect':
      playTone(440, now, 0.22, 0.05);
      playTone(659.25, now + 0.09, 0.28, 0.055);
      playTone(880, now + 0.18, 0.35, 0.05);
      break;
    case 'complete':
      playTone(523.25, now, 0.18, 0.05);
      playTone(659.25, now + 0.1, 0.2, 0.05);
      playTone(783.99, now + 0.2, 0.32, 0.055);
      break;
    case 'fanfare':
      playTone(523.25, now, 0.25, 0.045);
      playTone(659.25, now + 0.09, 0.28, 0.045);
      playTone(783.99, now + 0.18, 0.34, 0.05);
      playTone(1046.5, now + 0.28, 0.45, 0.045);
      break;
  }
}
