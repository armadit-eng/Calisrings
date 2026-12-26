import React, { useState } from 'react';
import {
  CheckSquare,
  Square,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertTriangle,
  ArrowDownLeft,
  ArrowUpRight,
  Crosshair,
  Maximize2,
} from 'lucide-react';
import {
  DifficultyLevelId,
  DiagramId,
  PHASES,
  RingExercise,
} from '../data/ringsCurriculum';
import { ExercisePoseThumbnail } from './ExercisePoseThumbnail';

interface PhaseCurriculumProps {
  selectedPhase: DifficultyLevelId;
  onSelectPhase: (id: DifficultyLevelId) => void;
  completedExercises: Record<string, boolean>;
  onToggleExercise: (id: string) => void;
  completedGoals: Record<string, boolean>;
  onToggleGoal: (id: string) => void;
  onOpenDiagram: (id: DiagramId) => void;
  onPreviewPose?: (pose: { id: string; name: string }) => void;
}

export const PhaseCurriculum: React.FC<PhaseCurriculumProps> = ({
  selectedPhase,
  onSelectPhase,
  completedExercises,
  onToggleExercise,
  completedGoals,
  onToggleGoal,
  onOpenDiagram,
  onPreviewPose,
}) => {
  const [selectedDay, setSelectedDay] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [showSchedule, setShowSchedule] = useState<boolean>(false);

  const phase = PHASES.find((p) => p.id === selectedPhase) ?? PHASES[0];
  const session =
    phase.sessions.find((s) => s.dayCode === selectedDay) ?? phase.sessions[0];

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const phaseDoneGoals = phase.goals.filter((g) => completedGoals[g.id]).length;
  const sessionDoneExercises = session.exercises.filter(
    (ex) => completedExercises[ex.id]
  ).length;

  return (
    <section id="kurikulum" className="py-16 border-b border-[#E2E2DC]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#575753] mb-2">
              KURIKULUM 4 TINGKAT KESULITAN · BEGINNER HINGGA PRO
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#141413]">
              Program Latihan Per Fase
            </h2>
          </div>
          <p className="text-sm text-[#575753] max-w-md leading-relaxed">
            Pilih tingkat kesulitan sesuai kemampuan saat ini. Klik setiap gerakan untuk melihat panduan teknik, kesalahan umum, regresi, dan progresi.
          </p>
        </div>

        {/* 4-Phase Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10 no-print">
          {PHASES.map((p) => {
            const active = p.id === phase.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  onSelectPhase(p.id);
                  setSelectedDay('A');
                }}
                className={`text-left p-4 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#C4F500] border-[#141413] text-[#141413]'
                    : 'bg-white border-[#E2E2DC] text-[#141413] hover:border-[#141413]'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs mb-2">
                  <span className="font-semibold">
                    FASE {p.number} · {p.weeks}
                  </span>
                  <span>{active ? 'AKTIF' : 'PILIH'}</span>
                </div>
                <div className="font-display text-lg font-extrabold tracking-tight">
                  {p.name}
                </div>
                <p
                  className={`text-xs mt-1 line-clamp-2 ${
                    active ? 'text-[#141413]/80' : 'text-[#575753]'
                  }`}
                >
                  {p.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Phase Overview & Goals */}
        <div className="bg-white border border-[#E2E2DC] p-6 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-baseline justify-between border-b border-[#E2E2DC] pb-4">
                <div>
                  <span className="font-mono text-xs text-[#575753]">
                    FASE {phase.number} · {phase.weeks}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-extrabold text-[#141413] mt-0.5">
                    {phase.name}: {phase.subtitle}
                  </h3>
                </div>
                <span className="font-display text-4xl font-black text-[#E2E2DC] select-none hidden sm:inline">
                  {phase.number}
                </span>
              </div>

              <p className="text-sm md:text-base text-[#141413] leading-relaxed">
                {phase.summary}
              </p>

              <div className="bg-[#F6F6F3] border border-[#E2E2DC] p-4 text-xs text-[#575753] leading-relaxed">
                <span className="font-mono font-bold text-[#141413]">
                  CATATAN TRANSISI:{' '}
                </span>
                {phase.transitionNote}
              </div>

              <div className="pt-1 no-print">
                <button
                  type="button"
                  onClick={() => setShowSchedule((prev) => !prev)}
                  className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#141413] underline underline-offset-4 hover:text-[#575753] cursor-pointer"
                >
                  {showSchedule
                    ? 'Sembunyikan Jadwal Mingguan'
                    : 'Lihat Jadwal Mingguan (Senin–Minggu)'}
                  {showSchedule ? (
                    <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Phase Goal Checklist */}
            <div className="lg:col-span-5 bg-[#F6F6F3] border border-[#E2E2DC] p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold text-[#141413]">
                  GOAL KELULUSAN FASE {phase.number}
                </span>
                <span className="font-mono text-xs tabular-nums text-[#575753]">
                  {phaseDoneGoals}/{phase.goals.length} tercapai
                </span>
              </div>
              <ul className="space-y-2.5">
                {phase.goals.map((goal) => {
                  const checked = !!completedGoals[goal.id];
                  return (
                    <li key={goal.id}>
                      <button
                        type="button"
                        onClick={() => onToggleGoal(goal.id)}
                        className="w-full text-left flex items-start gap-2.5 text-sm leading-snug cursor-pointer group"
                      >
                        {checked ? (
                          <CheckSquare
                            className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <Square
                            className="w-4 h-4 text-[#575753] group-hover:text-[#141413] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={
                            checked
                              ? 'line-through text-[#575753]'
                              : 'text-[#141413]'
                          }
                        >
                          {goal.text}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Expandable Weekly Schedule Table */}
          {showSchedule && (
            <div className="mt-6 pt-6 border-t border-[#E2E2DC] overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#141413] text-white font-mono text-xs">
                    <th className="py-2.5 px-3 font-semibold">HARI</th>
                    <th className="py-2.5 px-3 font-semibold">SESI</th>
                    <th className="py-2.5 px-3 font-semibold">FOKUS LATIHAN</th>
                    <th className="py-2.5 px-3 font-semibold text-right">DURASI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E2DC]">
                  {phase.schedule.map((row) => (
                    <tr
                      key={row.day}
                      className={row.isRest ? 'bg-[#F6F6F3] text-[#575753]' : 'bg-white'}
                    >
                      <td className="py-2.5 px-3 font-semibold">{row.day}</td>
                      <td className="py-2.5 px-3 font-mono text-xs">{row.session}</td>
                      <td className="py-2.5 px-3">{row.focus}</td>
                      <td className="py-2.5 px-3 font-mono text-xs tabular-nums text-right">
                        {row.duration}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Session Selector Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 no-print">
          <div className="flex items-center gap-1 bg-white border border-[#E2E2DC] p-1 overflow-x-auto">
            {phase.sessions.map((s) => {
              const active = s.dayCode === session.dayCode;
              return (
                <button
                  key={s.dayCode}
                  type="button"
                  onClick={() => setSelectedDay(s.dayCode)}
                  className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#141413] text-[#C4F500]'
                      : 'text-[#575753] hover:text-[#141413]'
                  }`}
                >
                  Hari {s.dayCode} · {s.dayLabel}
                </button>
              );
            })}
          </div>

          <div className="font-mono text-xs text-[#575753] tabular-nums">
            Sesi {session.dayCode} · {session.duration} · {sessionDoneExercises}/
            {session.exercises.length} gerakan selesai
          </div>
        </div>

        {/* Session Title Header */}
        <div className="bg-[#141413] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 bg-[#C4F500] text-[#141413] font-display font-black text-base flex items-center justify-center shrink-0">
              {session.dayCode}
            </span>
            <div>
              <h4 className="font-display text-lg font-bold tracking-tight">
                {session.title}
              </h4>
              <p className="text-xs text-[#D4D4CD]">{session.focus}</p>
            </div>
          </div>
          <span className="font-mono text-xs text-[#C4F500] whitespace-nowrap">
            SKILL DULU SAAT FRESH
          </span>
        </div>

        {/* Exercises List */}
        <div className="bg-white border-x border-b border-[#E2E2DC] divide-y divide-[#E2E2DC]">
          {session.exercises.map((ex: RingExercise, idx: number) => {
            const isExpanded = !!expandedIds[ex.id];
            const isDone = !!completedExercises[ex.id];

            return (
              <div key={ex.id} className="p-4 sm:p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Left: Checkbox + Reference Pose Thumbnail + Name + Metadata */}
                  <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                    <button
                      type="button"
                      onClick={() => onToggleExercise(ex.id)}
                      className="mt-0.5 text-[#575753] hover:text-[#141413] cursor-pointer shrink-0 no-print"
                      aria-label={`Tandai ${ex.name} selesai`}
                    >
                      {isDone ? (
                        <CheckSquare className="w-5 h-5 text-[#0F766E]" />
                      ) : (
                        <Square className="w-5 h-5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (ex.diagramId) {
                          onOpenDiagram(ex.diagramId);
                        } else if (onPreviewPose) {
                          onPreviewPose({ id: ex.id, name: ex.name });
                        } else {
                          toggleExpand(ex.id);
                        }
                      }}
                      className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 border border-[#141413] bg-[#E3E3E1] overflow-hidden cursor-pointer hover:opacity-90 transition-opacity block"
                      title={
                        ex.diagramId
                          ? 'Lihat video & blueprint teknik di Inspektor'
                          : 'Perbesar video / ilustrasi gerakan'
                      }
                    >
                      <ExercisePoseThumbnail
                        exerciseId={ex.id}
                        exerciseName={ex.name}
                      />
                    </button>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#575753] mb-1">
                        <span>0{idx + 1}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#141413]">
                          {ex.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Strap: {ex.strapHeight}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ex.rir}</span>
                      </div>

                      <h5
                        className={`font-display text-lg font-bold tracking-tight ${
                          isDone ? 'line-through text-[#575753]' : 'text-[#141413]'
                        }`}
                      >
                        {ex.name}
                      </h5>
                      <p className="text-sm text-[#575753] mt-1 leading-relaxed">
                        {ex.summary}
                      </p>
                    </div>
                  </div>

                  {/* Right: Tabular Metrics & Expand Trigger */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 lg:gap-6 shrink-0">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-2.5 font-mono text-xs tabular-nums">
                      <div>
                        <div className="text-[#787872] text-[10px]">SET</div>
                        <div className="font-bold text-[#141413]">{ex.sets}</div>
                      </div>
                      <div>
                        <div className="text-[#787872] text-[10px]">TARGET</div>
                        <div className="font-bold text-[#141413] whitespace-nowrap">
                          {ex.repsOrDuration}
                        </div>
                      </div>
                      <div>
                        <div className="text-[#787872] text-[10px]">TEMPO</div>
                        <div className="font-bold text-[#141413] whitespace-nowrap">
                          {ex.tempo}
                        </div>
                      </div>
                      <div>
                        <div className="text-[#787872] text-[10px]">REST</div>
                        <div className="font-bold text-[#141413] whitespace-nowrap">
                          {ex.rest}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExpand(ex.id)}
                      className="px-3.5 py-2 border border-[#E2E2DC] bg-[#F6F6F3] hover:border-[#141413] text-xs font-semibold text-[#141413] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer no-print"
                    >
                      {isExpanded ? 'Tutup Teknik' : 'Panduan Teknik'}
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Technique & Progression Details */}
                {isExpanded && (
                  <div className="mt-5 pt-5 border-t border-[#F0F0EB] pl-0 sm:pl-8 grid grid-cols-1 md:grid-cols-12 gap-5">
                    <div className="md:col-span-7 space-y-3">
                      <div className="flex items-center gap-2 text-[#0F766E]">
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="font-mono text-xs font-bold">
                          LANGKAH TEKNIK BENAR
                        </span>
                      </div>
                      <ul className="space-y-2 text-sm text-[#141413]">
                        {ex.techniqueCues.map((cue, cIdx) => (
                          <li key={cIdx} className="flex items-start gap-2.5 leading-relaxed">
                            <span className="font-mono text-xs text-[#575753] mt-1">
                              {cIdx + 1}.
                            </span>
                            <span>{cue}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="bg-[#FEF2F2] border border-[#FECACA] p-3.5 mt-3">
                        <div className="flex items-center gap-1.5 text-[#B91C1C] font-mono text-xs font-bold mb-1">
                          <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                          KESALAHAN UMUM
                        </div>
                        <p className="text-xs text-[#141413] leading-relaxed">
                          {ex.commonMistake}
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-5 space-y-3">
                      <div className="bg-[#F6F6F3] border border-[#E2E2DC] p-3.5">
                        <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-[#141413] mb-1">
                          <ArrowDownLeft className="w-3.5 h-3.5" aria-hidden="true" />
                          REGRESI (JIKA TERLALU BERAT)
                        </div>
                        <p className="text-xs text-[#575753] leading-relaxed">
                          {ex.regression}
                        </p>
                      </div>

                      <div className="bg-[#F6F6F3] border border-[#E2E2DC] p-3.5">
                        <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-[#141413] mb-1">
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          PROGRESI BERIKUTNYA
                        </div>
                        <p className="text-xs text-[#575753] leading-relaxed">
                          {ex.progression}
                        </p>
                      </div>

                      {ex.diagramId ? (
                        <button
                          type="button"
                          onClick={() => onOpenDiagram(ex.diagramId!)}
                          className="w-full py-2.5 px-4 bg-[#C4F500] border border-[#141413] text-[#141413] text-xs font-bold inline-flex items-center justify-center gap-2 hover:bg-[#b8e600] transition-colors cursor-pointer no-print"
                        >
                          <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
                          Buka Video &amp; Blueprint di Inspektor
                        </button>
                      ) : (
                        onPreviewPose && (
                          <button
                            type="button"
                            onClick={() => onPreviewPose({ id: ex.id, name: ex.name })}
                            className="w-full py-2.5 px-4 bg-[#C4F500] border border-[#141413] text-[#141413] text-xs font-bold inline-flex items-center justify-center gap-2 hover:bg-[#b8e600] transition-colors cursor-pointer no-print"
                          >
                            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                            Perbesar Video / Ilustrasi Gerakan
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
