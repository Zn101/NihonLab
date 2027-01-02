export type AudioSpeed = 'slow' | 'normal';

const SPEED_KEY = 'ng_audio_speed';

export function getAudioSpeed(): AudioSpeed {
  if (typeof window === 'undefined') return 'normal';
  return localStorage.getItem(SPEED_KEY) === 'slow' ? 'slow' : 'normal';
}

export function setAudioSpeed(speed: AudioSpeed): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SPEED_KEY, speed);
}

function pickBestJapaneseVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  const jaVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));
  if (jaVoices.length === 0) return null;

  // Prefer higher-quality neural/OS Japanese voices over robotic fallbacks
  const preferred = jaVoices.find((v) =>
    /nanami|kyoko|google 日本語|haruka|o-ren|ayumi/i.test(v.name)
  );
  return preferred ?? jaVoices[0];
}

export function hasJapaneseVoice(): boolean {
  return pickBestJapaneseVoice() !== null;
}

/**
 * Plays Japanese pronunciation using the browser Web Speech API (ja-JP).
 * Supports learner-selectable speed: slow (0.72x) or normal (0.95x).
 */
export function speakJapanese(text: string, speedOverride?: AudioSpeed): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  const speed = speedOverride ?? getAudioSpeed();
  utterance.rate = speed === 'slow' ? 0.72 : 0.95;

  const jaVoice = pickBestJapaneseVoice();
  if (jaVoice) {
    utterance.voice = jaVoice;
  }
  window.speechSynthesis.speak(utterance);
  return true;
}
