import React, { useEffect, useState } from 'react';
import {
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Square,
  Timer,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { RingExercise, TrainingPhase, WorkoutSession } from '../data/ringsCurriculum';
import { EXERCISE_STEPS } from '../data/exerciseSteps';
import { ExercisePoseThumbnail } from './ExercisePoseThumbnail';
import { ExerciseLogPanel } from './ExerciseLogPanel';
import {
  parseDurationSeconds,
  playTimerCue,
  vibrateFinish,
  WorkoutLogEntry,
} from '../utils/workoutStorage';

interface ActiveSessionModalProps {
  phase: TrainingPhase;
  session: WorkoutSession;
  initialIndex?: number;
  completedExercises: Record<string, boolean>;
  onToggleExercise: (id: string) => void;
  workoutLogs: Record<string, WorkoutLogEntry[]>;
  onAddLog: (
    exerciseId: string,
    payload: { sets: string; result: string; note?: string }
  ) => void;
  onDeleteLog: (exerciseId: string, entryId: string) => void;
  onClose: () => void;
}

export const ActiveSessionModal: React.FC<ActiveSessionModalProps> = ({
  phase,
  session,
  initialIndex = 0,
  completedExercises,
  onToggleExercise,
  workoutLogs,
  onAddLog,
  onDeleteLog,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(
    Math.min(Math.max(initialIndex, 0), session.exercises.length - 1)
  );
  const exercise: RingExercise = session.exercises[currentIndex];
  const isDone = !!completedExercises[exercise.id];
  const steps = EXERCISE_STEPS[exercise.id] ?? exercise.techniqueCues;

  const suggestedHoldSec = parseDurationSeconds(exercise.repsOrDuration, 30);
  const suggestedRestSec = parseDurationSeconds(exercise.rest, 90);

  const [timerMode, setTimerMode] = useState<'rest' | 'hold'>('rest');
  const [totalSec, setTotalSec] = useState(suggestedRestSec);
  const [secondsLeft, setSecondsLeft] = useState(suggestedRestSec);
  const [isRunning, setIsRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [timerDoneBanner, setTimerDoneBanner] = useState(false);

  // Sync timer suggestion when switching exercises
  useEffect(() => {
    const nextSec = parseDurationSeconds(exercise.rest, 90);
    setTimerMode('rest');
    setTotalSec(nextSec);
    setSecondsLeft(nextSec);
    setIsRunning(false);
    setTimerDoneBanner(false);
  }, [exercise.id, exercise.rest]);

  // Keyboard shortcuts: Escape closes, Left/Right moves between exercises
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  // Countdown tick
  useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          setTimerDoneBanner(true);
          if (soundEnabled) {
            playTimerCue('finish');
            vibrateFinish();
          }
          return 0;
        }
        if (soundEnabled && prev <= 4) {
          playTimerCue('tick');
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRunning, soundEnabled]);

  const applyPreset = (mode: 'rest' | 'hold', sec: number) => {
    setTimerMode(mode);
    setTotalSec(sec);
    setSecondsLeft(sec);
    setIsRunning(false);
    setTimerDoneBanner(false);
  };

  const formatMMSS = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const doneCount = session.exercises.filter(
    (ex) => completedExercises[ex.id]
  ).length;
  const sessionProgressPct = Math.round(
    (doneCount / Math.max(session.exercises.length, 1)) * 100
  );
  const timerProgressPct =
    totalSec > 0 ? Math.round(((totalSec - secondsLeft) / totalSec) * 100) : 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#F6F6F3] flex flex-col no-print"
      role="dialog"
      aria-modal="true"
      aria-label={`Mode Sesi Aktif ${session.title}`}
    >
      {/* Top Bar */}
      <header className="bg-[#141413] text-white border-b border-[#141413] shrink-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="font-mono text-[10px] text-[#C4F500] tracking-wider truncate">
              MODE SESI AKTIF · FASE {phase.number} · HARI {session.dayCode}
            </div>
            <div className="font-display text-sm sm:text-base font-extrabold truncate">
              {session.title}
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-xs tabular-nums text-[#D4D4CD] hidden sm:inline">
              {doneCount}/{session.exercises.length} selesai
            </span>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-3 bg-white/10 hover:bg-white/20 text-white text-xs font-mono font-bold inline-flex items-center gap-1.5 cursor-pointer"
              aria-label="Tutup Mode Sesi Aktif"
            >
              <X className="w-4 h-4" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
        {/* Thin session progress strip */}
        <div className="h-1 bg-white/15 w-full">
          <div
            className="h-full bg-[#C4F500] transition-all duration-300"
            style={{ width: `${sessionProgressPct}%` }}
          />
        </div>
      </header>

      {/* Scrollable Focused Body */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Large Visual + Quick Meta */}
          <div className="lg:col-span-5 space-y-4">
            <div className="border border-[#141413] bg-[#E3E3E1] aspect-square w-full overflow-hidden">
              <ExercisePoseThumbnail
                exerciseId={exercise.id}
                exerciseName={exercise.name}
                variant="full"
              />
            </div>

            <div className="grid grid-cols-4 gap-2 bg-white border border-[#E2E2DC] p-3 font-mono text-xs tabular-nums">
              <div>
                <div className="text-[9px] text-[#787872]">SET</div>
                <div className="font-bold text-[#141413]">{exercise.sets}</div>
              </div>
              <div>
                <div className="text-[9px] text-[#787872]">TARGET</div>
                <div className="font-bold text-[#141413] truncate">
                  {exercise.repsOrDuration}
                </div>
              </div>
              <div>
                <div className="text-[9px] text-[#787872]">TEMPO</div>
                <div className="font-bold text-[#141413]">{exercise.tempo}</div>
              </div>
              <div>
                <div className="text-[9px] text-[#787872]">REST</div>
                <div className="font-bold text-[#141413] truncate">
                  {exercise.rest}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Title + Steps + Timer + Log */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white border border-[#E2E2DC] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[11px] text-[#575753]">
                  GERAKAN {currentIndex + 1}/{session.exercises.length} ·{' '}
                  {exercise.category} · Strap: {exercise.strapHeight}
                </span>
                <span className="font-mono text-[11px] text-[#0F766E] font-bold">
                  {exercise.rir}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-[#141413]">
                {exercise.name}
              </h2>
              <p className="text-sm text-[#575753] mt-1.5 leading-relaxed">
                {exercise.summary}
              </p>

              {/* Numbered Beginner Steps */}
              <div className="mt-4 pt-4 border-t border-[#E2E2DC]">
                <div className="font-mono text-[10px] font-bold text-[#0F766E] mb-2">
                  LANGKAH MUDAH
                </div>
                <ol className="space-y-2 text-sm text-[#141413]">
                  {steps.map((step, sIdx) => (
                    <li
                      key={sIdx}
                      className="flex items-start gap-2.5 leading-snug"
                    >
                      <span className="font-mono text-[11px] font-bold text-[#0F766E] shrink-0 mt-0.5 tabular-nums">
                        0{sIdx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Built-in Hold & Rest Countdown Timer with Sound/Vibrate */}
            <div className="bg-[#141413] text-white border border-[#141413] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="font-mono text-[11px] font-bold text-[#C4F500] inline-flex items-center gap-1.5">
                  <Timer className="w-3.5 h-3.5" aria-hidden="true" />
                  TIMER {timerMode === 'hold' ? 'HOLD / SET' : 'ISTIRAHAT'}
                </div>
                <button
                  type="button"
                  onClick={() => setSoundEnabled((v) => !v)}
                  className="text-xs font-mono inline-flex items-center gap-1 text-[#D4D4CD] hover:text-white cursor-pointer"
                  aria-label={soundEnabled ? 'Matikan suara timer' : 'Nyalakan suara timer'}
                >
                  {soundEnabled ? (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-[#C4F500]" />
                      Suara On
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      Suara Off
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="font-display text-4xl sm:text-5xl font-black tabular-nums tracking-tight leading-none">
                    {formatMMSS(secondsLeft)}
                  </div>
                  {timerDoneBanner && (
                    <div className="font-mono text-[11px] text-[#C4F500] mt-1.5 font-bold">
                      WAKTU HABIS! SIAP LANJUT SET BERIKUTNYA
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (secondsLeft === 0) {
                        setSecondsLeft(totalSec);
                      }
                      setTimerDoneBanner(false);
                      setIsRunning((prev) => !prev);
                    }}
                    className="px-4 py-2.5 bg-[#C4F500] text-[#141413] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {isRunning ? (
                      <>
                        <Pause className="w-4 h-4" />
                        Jeda
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        Mulai
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsRunning(false);
                      setSecondsLeft(totalSec);
                      setTimerDoneBanner(false);
                    }}
                    className="px-3 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    aria-label="Reset timer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Timer progress bar */}
              <div className="h-1 bg-white/15 w-full mt-4 overflow-hidden">
                <div
                  className="h-full bg-[#C4F500] transition-all duration-300"
                  style={{ width: `${timerProgressPct}%` }}
                />
              </div>

              {/* Smart Presets */}
              <div className="flex flex-wrap gap-1.5 mt-3">
                <button
                  type="button"
                  onClick={() => applyPreset('hold', suggestedHoldSec)}
                  className={`px-2.5 py-1.5 font-mono text-[10px] font-bold cursor-pointer border ${
                    timerMode === 'hold' && totalSec === suggestedHoldSec
                      ? 'bg-[#C4F500] text-[#141413] border-[#C4F500]'
                      : 'border-white/25 text-[#D4D4CD] hover:border-white'
                  }`}
                >
                  Hold ({suggestedHoldSec}d)
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('rest', suggestedRestSec)}
                  className={`px-2.5 py-1.5 font-mono text-[10px] font-bold cursor-pointer border ${
                    timerMode === 'rest' && totalSec === suggestedRestSec
                      ? 'bg-[#C4F500] text-[#141413] border-[#C4F500]'
                      : 'border-white/25 text-[#D4D4CD] hover:border-white'
                  }`}
                >
                  Rest ({suggestedRestSec}d)
                </button>
                {[30, 60, 90, 120].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => applyPreset('rest', sec)}
                    className={`px-2.5 py-1.5 font-mono text-[10px] cursor-pointer border ${
                      totalSec === sec &&
                      !(
                        (timerMode === 'hold' && sec === suggestedHoldSec) ||
                        (timerMode === 'rest' && sec === suggestedRestSec)
                      )
                        ? 'bg-white text-[#141413] border-white font-bold'
                        : 'border-white/20 text-[#D4D4CD] hover:border-white'
                    }`}
                  >
                    {sec}d
                  </button>
                ))}
              </div>
            </div>

            {/* Inline Quick Log Panel */}
            <ExerciseLogPanel
              key={exercise.id}
              exerciseId={exercise.id}
              defaultSets={exercise.sets}
              defaultTarget={exercise.repsOrDuration}
              entries={workoutLogs[exercise.id] ?? []}
              onAddLog={onAddLog}
              onDeleteLog={onDeleteLog}
              compact
            />
          </div>
        </div>
      </div>

      {/* Bottom Navigation Bar */}
      <footer className="bg-white border-t border-[#141413] shrink-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="px-3.5 py-2.5 border border-[#E2E2DC] text-xs font-bold text-[#141413] inline-flex items-center gap-1 hover:border-[#141413] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Sebelumnya</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleExercise(exercise.id)}
            className={`px-4 py-2.5 border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              isDone
                ? 'bg-[#0F766E] border-[#0F766E] text-white'
                : 'bg-[#C4F500] border-[#141413] text-[#141413] hover:bg-[#b8e600]'
            }`}
          >
            {isDone ? (
              <>
                <CheckSquare className="w-4 h-4" />
                Selesai
              </>
            ) : (
              <>
                <Square className="w-4 h-4" />
                Tandai Selesai
              </>
            )}
          </button>

          <button
            type="button"
            disabled={currentIndex >= session.exercises.length - 1}
            onClick={() =>
              setCurrentIndex((i) => Math.min(session.exercises.length - 1, i + 1))
            }
            className="px-3.5 py-2.5 bg-[#141413] text-white text-xs font-bold inline-flex items-center gap-1 hover:bg-[#2a2a28] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
          >
            <span className="hidden sm:inline">Berikutnya</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
};
