import { useEffect, useState } from 'react';
import { Printer, RotateCcw, Check } from 'lucide-react';
import {
  CORE_PRINCIPLES,
  COOLDOWN_PROTOCOL,
  DiagramId,
  DifficultyLevelId,
  PHASES,
  STRAP_HEIGHT_GUIDE,
  WARMUP_PROTOCOL,
} from './data/ringsCurriculum';
import { PhaseCurriculum } from './components/PhaseCurriculum';
import { TechniqueInspector } from './components/TechniqueInspector';
import { ProgressionAndFaq } from './components/ProgressionAndFaq';
import { PWAInstallButton, OfflineIndicator } from './components/PWAInstallButton';
import { exportCalisRingsPdf } from './utils/exportPdf';

const STORAGE_PHASE_KEY = 'calis_rings_phase_v1';
const STORAGE_EXERCISES_KEY = 'calis_rings_exercises_v1';
const STORAGE_GOALS_KEY = 'calis_rings_goals_v1';

export default function App() {
  const [selectedPhase, setSelectedPhase] = useState<DifficultyLevelId>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PHASE_KEY);
      if (
        saved === 'fase-1' ||
        saved === 'fase-2' ||
        saved === 'fase-3' ||
        saved === 'fase-4'
      ) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'fase-1';
  });

  const [completedExercises, setCompletedExercises] = useState<
    Record<string, boolean>
  >(() => {
    try {
      const saved = localStorage.getItem(STORAGE_EXERCISES_KEY);
      const parsed = saved ? JSON.parse(saved) : null;
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
        ? parsed
        : {};
    } catch {
      return {};
    }
  });

  const [completedGoals, setCompletedGoals] = useState<Record<string, boolean>>(
    () => {
      try {
        const saved = localStorage.getItem(STORAGE_GOALS_KEY);
        const parsed = saved ? JSON.parse(saved) : null;
        return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
          ? parsed
          : {};
      } catch {
        return {};
      }
    }
  );

  const [selectedDiagram, setSelectedDiagram] =
    useState<DiagramId>('support-rto');

  const [protocolTab, setProtocolTab] = useState<'warmup' | 'strap' | 'cooldown'>(
    'warmup'
  );
  const [pdfStatus, setPdfStatus] = useState<'idle' | 'generating' | 'done'>('idle');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PHASE_KEY, selectedPhase);
    } catch {
      // ignore
    }
  }, [selectedPhase]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_EXERCISES_KEY,
        JSON.stringify(completedExercises)
      );
    } catch {
      // ignore
    }
  }, [completedExercises]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_GOALS_KEY, JSON.stringify(completedGoals));
    } catch {
      // ignore
    }
  }, [completedGoals]);

  const handleToggleExercise = (id: string) => {
    setCompletedExercises((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleGoal = (id: string) => {
    setCompletedGoals((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleJumpToPhase = (phaseId: DifficultyLevelId) => {
    setSelectedPhase(phaseId);
    const el = document.getElementById('kurikulum');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenDiagram = (id: DiagramId) => {
    setSelectedDiagram(id);
    const el = document.getElementById('teknik');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetProgress = () => {
    setCompletedExercises({});
    setCompletedGoals({});
  };

  const handleDownloadPdf = async () => {
    if (pdfStatus === 'generating') return;
    setPdfStatus('generating');
    try {
      await exportCalisRingsPdf();
      setPdfStatus('done');
      window.setTimeout(() => setPdfStatus('idle'), 3500);
    } catch {
      setPdfStatus('idle');
      window.print();
    }
  };

  const totalExercisesDone = Object.values(completedExercises).filter(Boolean).length;
  const totalGoalsDone = Object.values(completedGoals).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#F6F6F3] text-[#141413]">
      {/* Top volt-lime signature accent strip */}
      <div className="h-1.5 w-full bg-[#C4F500] no-print" />

      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-[#F6F6F3]/95 backdrop-blur-sm border-b border-[#E2E2DC] no-print">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-black tracking-tight text-[#141413] whitespace-nowrap shrink-0"
          >
            CALIS RINGS
          </a>

          {/* Zone 2: 5 clean single-line text nav links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#575753]"
            aria-label="Navigasi utama"
          >
            <a
              href="#prinsip"
              className="hover:text-[#141413] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Prinsip
            </a>
            <a
              href="#protokol"
              className="hover:text-[#141413] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Protokol
            </a>
            <a
              href="#kurikulum"
              className="hover:text-[#141413] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Kurikulum
            </a>
            <a
              href="#teknik"
              className="hover:text-[#141413] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Teknik
            </a>
            <a
              href="#progresi"
              className="hover:text-[#141413] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Progresi
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <a
              href="#kurikulum"
              className="px-4 py-2 bg-[#141413] text-[#C4F500] text-xs font-bold tracking-wide hover:bg-[#2a2a28] transition-colors whitespace-nowrap shrink-0 inline-block"
            >
              Mulai Program
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Cover Section (Faithful to KABUR.GYM Editorial Athletic DNA) */}
        <section className="pt-14 pb-12 border-b border-[#141413] bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#575753] mb-8">
              <span>CALIS RINGS · PANDUAN LATIHAN GYMNASTIC RINGS</span>
              <span>BEGINNER — PRO · MINIMAL EQUIPMENT</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <h1 className="font-display font-black tracking-tight leading-[0.95] text-[clamp(2.65rem,6vw,4.75rem)] text-[#141413]">
                  CALIS RINGS
                  <span className="block outline-display mt-1">PROGRAM</span>
                </h1>
                <p className="text-base md:text-lg text-[#575753] mt-6 max-w-2xl leading-relaxed">
                  Kurikulum latihan gymnastic rings bertahap dalam 4 tingkat kesulitan — dilengkapi teknik biomekanik yang benar, manajemen tendon siku &amp; bahu, serta peta progresi dari Ring Support hingga Strict Muscle-Up dan Front Lever.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <a
                  href="#teknik"
                  className="px-5 py-3 bg-[#C4F500] border border-[#141413] text-[#141413] text-sm font-bold text-center hover:bg-[#b8e600] transition-colors whitespace-nowrap"
                >
                  Buka Inspektor Teknik
                </a>
                <PWAInstallButton />
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={pdfStatus === 'generating'}
                  className="px-5 py-3 bg-white border border-[#E2E2DC] hover:border-[#141413] text-[#141413] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer no-print disabled:opacity-60"
                >
                  {pdfStatus === 'done' ? (
                    <>
                      <Check className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                      PDF Siap / Terunduh
                    </>
                  ) : (
                    <>
                      <Printer className="w-4 h-4" aria-hidden="true" />
                      {pdfStatus === 'generating'
                        ? 'Menyiapkan PDF...'
                        : 'Unduh Panduan PDF'}
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 4-Column Quantitative Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#141413] mt-12 divide-y lg:divide-y-0 divide-x divide-[#E2E2DC]">
              <div className="py-5 pr-4">
                <div className="font-display text-3xl md:text-4xl font-black text-[#141413] tabular-nums">
                  4
                </div>
                <div className="font-mono text-xs text-[#575753] mt-1">
                  FASE KESULITAN
                </div>
              </div>
              <div className="py-5 px-4">
                <div className="font-display text-3xl md:text-4xl font-black text-[#141413] tabular-nums">
                  4
                </div>
                <div className="font-mono text-xs text-[#575753] mt-1">
                  HARI / MINGGU
                </div>
              </div>
              <div className="py-5 px-4">
                <div className="font-display text-3xl md:text-4xl font-black text-[#141413] tabular-nums">
                  45+
                </div>
                <div className="font-mono text-xs text-[#575753] mt-1">
                  GERAKAN &amp; PROGRESI
                </div>
              </div>
              <div className="py-5 pl-4">
                <div className="font-display text-3xl md:text-4xl font-black text-[#141413] tabular-nums">
                  6
                </div>
                <div className="font-mono text-xs text-[#575753] mt-1">
                  BLUEPRINT TEKNIK
                </div>
              </div>
            </div>

            {/* Interactive 4-Phase Roadmap Strip */}
            <div className="mt-8">
              <div className="font-mono text-xs text-[#575753] mb-3">
                ROADMAP / 4 FASE (KLIK UNTUK MEMBUKA)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {PHASES.map((phase) => {
                  const isActive = phase.id === selectedPhase;
                  return (
                    <button
                      key={phase.id}
                      type="button"
                      onClick={() => handleJumpToPhase(phase.id)}
                      className={`text-left p-4 border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#C4F500] border-[#141413]'
                          : 'bg-[#F6F6F3] border-[#E2E2DC] hover:border-[#141413]'
                      }`}
                    >
                      <div className="font-mono text-[11px] text-[#575753]">
                        FASE {phase.number} · {phase.weeks}
                      </div>
                      <div className="font-display text-base font-extrabold text-[#141413] mt-0.5">
                        {phase.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Core Principles */}
        <section id="prinsip" className="py-16 border-b border-[#E2E2DC]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-10">
              <p className="font-mono text-xs tracking-wider text-[#575753] mb-2">
                PANDUAN PENGGUNAAN · FONDASI KEAMANAN &amp; HASIL
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#141413]">
                Prinsip Dasar Latihan Ring
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CORE_PRINCIPLES.map((item) => (
                <article
                  key={item.index}
                  className="bg-white border border-[#E2E2DC] p-6"
                >
                  <div className="font-mono text-xs font-bold text-[#575753] mb-2">
                    {item.index}
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#141413] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#575753] leading-relaxed">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Warm-up, Strap Setup & Cool-Down Protocol */}
        <section id="protokol" className="py-16 border-b border-[#E2E2DC] bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <p className="font-mono text-xs tracking-wider text-[#575753] mb-2">
                  PROTOKOL WAJIB SEBELUM &amp; SESUDAH SESI
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#141413]">
                  Warm-Up, Setting Strap &amp; Cool-Down
                </h2>
              </div>

              <div className="flex items-center gap-1 bg-[#F6F6F3] p-1 border border-[#E2E2DC] self-start">
                <button
                  type="button"
                  onClick={() => setProtocolTab('warmup')}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    protocolTab === 'warmup'
                      ? 'bg-[#141413] text-[#C4F500]'
                      : 'text-[#575753] hover:text-[#141413]'
                  }`}
                >
                  Warm-Up (~10 mnt)
                </button>
                <button
                  type="button"
                  onClick={() => setProtocolTab('strap')}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    protocolTab === 'strap'
                      ? 'bg-[#141413] text-[#C4F500]'
                      : 'text-[#575753] hover:text-[#141413]'
                  }`}
                >
                  Setting Tinggi Strap
                </button>
                <button
                  type="button"
                  onClick={() => setProtocolTab('cooldown')}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    protocolTab === 'cooldown'
                      ? 'bg-[#141413] text-[#C4F500]'
                      : 'text-[#575753] hover:text-[#141413]'
                  }`}
                >
                  Cool-Down (~8 mnt)
                </button>
              </div>
            </div>

            {protocolTab === 'warmup' && (
              <div className="overflow-x-auto border border-[#E2E2DC]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#141413] text-white font-mono text-xs">
                      <th className="py-3 px-4 font-semibold">LATIHAN PEMANASAN</th>
                      <th className="py-3 px-4 font-semibold">SET</th>
                      <th className="py-3 px-4 font-semibold">REPS / DURASI</th>
                      <th className="py-3 px-4 font-semibold">CATATAN TEKNIS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E2DC]">
                    {WARMUP_PROTOCOL.map((row) => (
                      <tr key={row.name} className="bg-white">
                        <td className="py-3 px-4 font-semibold text-[#141413]">
                          {row.name}
                          {row.critical && (
                            <span className="ml-2 font-mono text-[11px] font-bold text-[#B91C1C]">
                              · WAJIB
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs tabular-nums">
                          {row.sets}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs tabular-nums whitespace-nowrap">
                          {row.duration}
                        </td>
                        <td className="py-3 px-4 text-[#575753] leading-relaxed">
                          {row.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {protocolTab === 'strap' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {STRAP_HEIGHT_GUIDE.map((item, idx) => (
                  <div
                    key={item.name}
                    className="border border-[#E2E2DC] bg-[#F6F6F3] p-5"
                  >
                    <div className="font-mono text-xs font-bold text-[#575753] mb-1.5">
                      POSISI 0{idx + 1} · {item.measurement}
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-[#141413] mb-2">
                      {item.name}
                    </h3>
                    <p className="text-sm text-[#575753] leading-relaxed">
                      {item.usage}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {protocolTab === 'cooldown' && (
              <div className="overflow-x-auto border border-[#E2E2DC]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#141413] text-white font-mono text-xs">
                      <th className="py-3 px-4 font-semibold">PEREGANGAN</th>
                      <th className="py-3 px-4 font-semibold">DURASI</th>
                      <th className="py-3 px-4 font-semibold">CATATAN</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E2DC]">
                    {COOLDOWN_PROTOCOL.map((row) => (
                      <tr key={row.stretch} className="bg-white">
                        <td className="py-3 px-4 font-semibold text-[#141413]">
                          {row.stretch}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs tabular-nums whitespace-nowrap">
                          {row.duration}
                        </td>
                        <td className="py-3 px-4 text-[#575753] leading-relaxed">
                          {row.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* 4-Phase Interactive Curriculum */}
        <PhaseCurriculum
          selectedPhase={selectedPhase}
          onSelectPhase={setSelectedPhase}
          completedExercises={completedExercises}
          onToggleExercise={handleToggleExercise}
          completedGoals={completedGoals}
          onToggleGoal={handleToggleGoal}
          onOpenDiagram={handleOpenDiagram}
        />

        {/* Interactive Technique & Biomechanics Inspector */}
        <TechniqueInspector
          selectedId={selectedDiagram}
          onSelectId={setSelectedDiagram}
        />

        {/* Progression Paths & FAQ */}
        <ProgressionAndFaq onJumpToPhase={handleJumpToPhase} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="py-10 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#575753]">
          <div className="space-y-1">
            <div className="font-display font-black text-sm text-[#141413]">
              CALIS RINGS · PANDUAN GYMNASTIC RINGS
            </div>
            <p>
              Progres tercatat otomatis di browser ({totalExercisesDone} latihan &amp; {totalGoalsDone} goal fase selesai).
            </p>
          </div>

          <div className="flex items-center gap-4 no-print">
            {(totalExercisesDone > 0 || totalGoalsDone > 0) && (
              <button
                type="button"
                onClick={handleResetProgress}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#575753] hover:text-[#141413] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset Progres
              </button>
            )}
            <a href="#top" className="font-mono text-xs text-[#141413] hover:underline">
              Kembali ke Atas
            </a>
          </div>
        </div>
      </footer>
      <OfflineIndicator />
    </div>
  );
}
