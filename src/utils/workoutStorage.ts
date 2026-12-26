export interface WorkoutLogEntry {
  id: string;
  date: string; // e.g. "26 Des 2026"
  sets: string;
  result: string; // e.g. "8, 8, 7 reps" or "30 det"
  note?: string;
}

export type WorkoutLogsMap = Record<string, WorkoutLogEntry[]>;

export const STORAGE_LOGS_KEY = 'calis_rings_logs_v1';

export function loadWorkoutLogs(): WorkoutLogsMap {
  try {
    const saved = localStorage.getItem(STORAGE_LOGS_KEY);
    const parsed = saved ? JSON.parse(saved) : null;
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed
      : {};
  } catch {
    return {};
  }
}

export function saveWorkoutLogs(logs: WorkoutLogsMap): void {
  try {
    localStorage.setItem(STORAGE_LOGS_KEY, JSON.stringify(logs));
  } catch {
    // ignore storage quota errors
  }
}

export function formatShortDateId(date: Date = new Date()): string {
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'Mei',
    'Jun',
    'Jul',
    'Agu',
    'Sep',
    'Okt',
    'Nov',
    'Des',
  ];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

/**
 * Parse strings like "60–90 det", "20–30 det", "2–3 mnt", "45–60 detik"
 * into a practical default number of seconds for the Active Session timer.
 */
export function parseDurationSeconds(text: string, fallback = 60): number {
  const lower = text.toLowerCase();
  const minMatch = lower.match(/(\d+(?:[.,]\d+)?)\s*(?:[–-]\s*\d+(?:[.,]\d+)?)?\s*mnt|menit/);
  if (minMatch) {
    const num = parseFloat((minMatch[1] || '1').replace(',', '.'));
    if (!Number.isNaN(num) && num > 0) return Math.round(num * 60);
  }
  const secMatch = lower.match(/(\d+)\s*(?:[–-]\s*\d+)?\s*(?:det|detik|dtk|s\b)/);
  if (secMatch) {
    const num = parseInt(secMatch[1], 10);
    if (!Number.isNaN(num) && num > 0) return num;
  }
  return fallback;
}

/**
 * Lightweight Web Audio chime for timer end / countdown cues.
 */
export function playTimerCue(kind: 'finish' | 'tick'): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const playTone = (freq: number, startOffset: number, duration: number, gainPeak: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === 'finish' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + startOffset);
      gain.gain.exponentialRampToValueAtTime(
        gainPeak,
        ctx.currentTime + startOffset + 0.015
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        ctx.currentTime + startOffset + duration
      );
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + startOffset);
      osc.stop(ctx.currentTime + startOffset + duration + 0.02);
    };

    if (kind === 'tick') {
      playTone(620, 0, 0.08, 0.08);
    } else {
      playTone(784, 0, 0.16, 0.16);
      playTone(1046.5, 0.18, 0.28, 0.18);
    }

    window.setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 800);
  } catch {
    // ignore audio restrictions
  }
}

export function vibrateFinish(): void {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([160, 80, 200]);
    }
  } catch {
    // ignore vibration unsupported
  }
}
