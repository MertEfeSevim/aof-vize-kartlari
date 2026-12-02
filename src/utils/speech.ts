// Studio-quality Neural Turkish Text-to-Speech player with prefetching,
// voice selection, mobile autoplay unlock, and instant click-to-stop.

export type VoiceId =
  | 'tr-TR-EmelNeural'
  | 'tr-TR-AhmetNeural'
  | 'en-US-AvaMultilingualNeural'
  | 'en-US-AndrewMultilingualNeural';

export interface VoiceOption {
  id: VoiceId;
  name: string;
  badge: string;
  emoji: string;
}

export const VOICE_OPTIONS: VoiceOption[] = [
  {
    id: 'tr-TR-EmelNeural',
    name: 'Emel',
    badge: 'Doğal Kadın',
    emoji: '👩',
  },
  {
    id: 'tr-TR-AhmetNeural',
    name: 'Ahmet',
    badge: 'Doğal Erkek',
    emoji: '👨',
  },
  {
    id: 'en-US-AvaMultilingualNeural',
    name: 'Ava',
    badge: 'Yumuşak Kadın',
    emoji: '✨',
  },
  {
    id: 'en-US-AndrewMultilingualNeural',
    name: 'Andrew',
    badge: 'Stüdyo Erkek',
    emoji: '🎙️',
  },
];

const VOICE_STORAGE_KEY = 'aof_vize_neural_voice';

type SpeechListener = (speaking: boolean) => void;

let currentSessionId = 0;
let isCurrentlySpeaking = false;
let activeAbortController: AbortController | null = null;
const listeners = new Set<SpeechListener>();

// In-memory cache of fetched MP3 Blob URLs keyed by `${voice}::${text}`
const audioBlobCache = new Map<string, string>();
const inflightFetches = new Map<string, Promise<string>>();

// Tiny 1-sample silent WAV data URI to unlock HTMLAudioElement on iOS/Android tap
const SILENT_WAV =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

let sharedAudio: HTMLAudioElement | null = null;
let audioUnlocked = false;

function getSharedAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = 'auto';
    sharedAudio.setAttribute('playsinline', 'true');
  }
  return sharedAudio;
}

export function getSelectedVoice(): VoiceId {
  if (typeof window === 'undefined') return 'tr-TR-EmelNeural';
  try {
    const saved = window.localStorage.getItem(VOICE_STORAGE_KEY) as VoiceId | null;
    if (saved && VOICE_OPTIONS.some((v) => v.id === saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'tr-TR-EmelNeural';
}

export function setSelectedVoice(voice: VoiceId): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(VOICE_STORAGE_KEY, voice);
  } catch {
    // ignore storage errors
  }
}

function notify(speaking: boolean) {
  isCurrentlySpeaking = speaking;
  listeners.forEach((fn) => fn(speaking));
}

export function subscribeSpeech(listener: SpeechListener): () => void {
  listeners.add(listener);
  listener(isCurrentlySpeaking);
  return () => {
    listeners.delete(listener);
  };
}

export function cleanTextForTurkishSpeech(raw: string): string {
  return raw
    // Strip raw Arabic script & guillemets so phonetic Turkish is spoken cleanly
    .replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF«»]+/g, ' ')
    .replace(/\.{3,}/g, ' boşluk ')
    .replace(/\bIII\.\s*/g, 'Üçüncü ')
    .replace(/\bII\.\s*/g, 'İkinci ')
    .replace(/\bI\.\s*/g, 'Birinci ')
    .replace(/[‘’`´']/g, '')
    .replace(/\s*[>→]\s*/g, ', ')
    .replace(/\s*\/\s*/g, ' veya ')
    .replace(/[—–]/g, ', ')
    .replace(/\(\s*\)/g, '')
    .replace(/\(([^)]+)\)/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function unlockSpeech(): void {
  if (typeof window === 'undefined') return;
  const audio = getSharedAudio();
  if (audio && !audioUnlocked) {
    try {
      audio.src = SILENT_WAV;
      const playPromise = audio.play();
      if (playPromise) {
        playPromise
          .then(() => {
            audio.pause();
            audio.currentTime = 0;
            audioUnlocked = true;
          })
          .catch(() => {
            // ignore
          });
      }
    } catch {
      // ignore
    }
  }
}

export function stopSpeaking(): void {
  currentSessionId += 1;

  if (activeAbortController) {
    try {
      activeAbortController.abort();
    } catch {
      // ignore
    }
    activeAbortController = null;
  }

  const audio = getSharedAudio();
  if (audio) {
    try {
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.currentTime = 0;
    } catch {
      // ignore
    }
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }

  notify(false);
}

async function fetchNeuralBlobUrl(
  cleanText: string,
  voice: VoiceId,
  signal?: AbortSignal
): Promise<string> {
  const key = `${voice}::${cleanText}`;
  const cached = audioBlobCache.get(key);
  if (cached) return cached;

  // Reuse an in-flight prefetch if one is already running without an aborted signal
  const existing = inflightFetches.get(key);
  if (existing && !signal) {
    return existing;
  }

  const url = `/api/tts?voice=${encodeURIComponent(voice)}&text=${encodeURIComponent(
    cleanText
  )}`;

  const promise = (async () => {
    const res = await fetch(url, signal ? { signal } : undefined);
    if (!res.ok) {
      throw new Error(`TTS HTTP ${res.status}`);
    }
    const blob = await res.blob();
    if (!blob || blob.size < 100) {
      throw new Error('Invalid audio blob');
    }
    const blobUrl = URL.createObjectURL(blob);
    audioBlobCache.set(key, blobUrl);
    return blobUrl;
  })();

  if (!signal) {
    inflightFetches.set(key, promise);
    promise.finally(() => {
      inflightFetches.delete(key);
    });
  }

  return promise;
}

export function prefetchTurkishSpeech(rawText: string, voiceOverride?: VoiceId): void {
  if (typeof window === 'undefined') return;
  const cleanText = cleanTextForTurkishSpeech(rawText);
  if (!cleanText) return;
  const voice = voiceOverride || getSelectedVoice();
  const key = `${voice}::${cleanText}`;
  if (audioBlobCache.has(key) || inflightFetches.has(key)) return;

  fetchNeuralBlobUrl(cleanText, voice).catch(() => {
    // Silent background prefetch; ignore errors
  });
}

function speakBrowserFallback(cleanText: string, sessionId: number): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (sessionId === currentSessionId) notify(false);
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'tr-TR';
    utterance.rate = 1.02;
    utterance.onend = () => {
      if (sessionId === currentSessionId) notify(false);
    };
    utterance.onerror = () => {
      if (sessionId === currentSessionId) notify(false);
    };
    window.speechSynthesis.speak(utterance);
  } catch {
    if (sessionId === currentSessionId) notify(false);
  }
}

export function speakTurkish(rawText: string, voiceOverride?: VoiceId): void {
  if (typeof window === 'undefined') return;

  const cleanText = cleanTextForTurkishSpeech(rawText);
  if (!cleanText) {
    stopSpeaking();
    return;
  }

  // Cancel any previous playback immediately
  stopSpeaking();

  const mySession = ++currentSessionId;
  const voice = voiceOverride || getSelectedVoice();
  const controller = new AbortController();
  activeAbortController = controller;

  notify(true);

  (async () => {
    try {
      const blobUrl = await fetchNeuralBlobUrl(cleanText, voice, controller.signal);
      if (mySession !== currentSessionId) return;

      const audio = getSharedAudio();
      if (!audio) {
        notify(false);
        return;
      }

      audioUnlocked = true;
      audio.onended = () => {
        if (mySession === currentSessionId) {
          notify(false);
        }
      };
      audio.onerror = () => {
        if (mySession === currentSessionId) {
          speakBrowserFallback(cleanText, mySession);
        }
      };

      audio.src = blobUrl;
      audio.currentTime = 0;
      await audio.play();
    } catch (err) {
      if (mySession !== currentSessionId) return;
      if (err instanceof DOMException && err.name === 'AbortError') {
        notify(false);
        return;
      }
      // Fallback to browser TTS only if network/API fails
      speakBrowserFallback(cleanText, mySession);
    }
  })();
}

if (typeof window !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopSpeaking();
    }
  });
}
