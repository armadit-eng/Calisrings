import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Play,
  Pause,
  RotateCcw,
  Wrench,
  Eye,
  Compass,
} from 'lucide-react';
import { DiagramId, TECHNIQUE_GUIDES } from '../data/ringsCurriculum';
import { RING_ILLUSTRATIONS } from '../data/ringIllustrations';
import { RingDiagram } from './RingDiagram';

interface TechniqueInspectorProps {
  selectedId: DiagramId;
  onSelectId: (id: DiagramId) => void;
}

type ViewMode = 'illustration' | 'blueprint' | 'wrong';

const TIMER_PRESETS = [
  { label: '20d Hold', seconds: 20 },
  { label: '30d Hold', seconds: 30 },
  { label: '60d Rest', seconds: 60 },
  { label: '90d Rest', seconds: 90 },
  { label: '120d Rest', seconds: 120 },
];

export const TechniqueInspector: React.FC<TechniqueInspectorProps> = ({
  selectedId,
  onSelectId,
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>('illustration');
  const [imgError, setImgError] = useState<Record<string, boolean>>({});
  const [videoError, setVideoError] = useState<Record<string, boolean>>({});
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(true);
  const [presetSeconds, setPresetSeconds] = useState<number>(30);
  const [secondsLeft, setSecondsLeft] = useState<number>(30);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const guide =
    TECHNIQUE_GUIDES.find((g) => g.id === selectedId) ?? TECHNIQUE_GUIDES[0];
  const illustration = RING_ILLUSTRATIONS[guide.id];
  const hasVideo = Boolean(illustration.videoSrc) && !videoError[guide.id];
  const activeImgSrc = illustration.gifSrc || illustration.src;
  const isWrongMode = viewMode === 'wrong';

  useEffect(() => {
    if (!isRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isRunning]);

  const handlePreset = (sec: number) => {
    setIsRunning(false);
    setPresetSeconds(sec);
    setSecondsLeft(sec);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(presetSeconds);
  };

  const formatTime = (totalSec: number) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <section id="teknik" className="py-16 border-b border-[#E2E2DC]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#575753] mb-2">
              LABORATORIUM BIOMEKANIK · PANDUAN TEKNIK BENAR
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#141413]">
              Inspektor Teknik Gymnastic Rings
            </h2>
          </div>
          <p className="text-sm text-[#575753] max-w-md leading-relaxed">
            Pilih gerakan untuk melihat ilustrasi postur ideal, blueprint posisi sendi, serta kesalahan umum yang harus dihindari.
          </p>
        </div>

        {/* Technique Selector Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-[#E2E2DC]"
          role="tablist"
          aria-label="Pilih teknik gymnastic rings"
        >
          {TECHNIQUE_GUIDES.map((item) => {
            const active = item.id === guide.id;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={active}
                onClick={() => onSelectId(item.id)}
                className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-[#141413] text-[#C4F500] border-[#141413]'
                    : 'bg-white text-[#141413] border-[#E2E2DC] hover:border-[#141413]'
                }`}
              >
                {item.title.split(' (')[0]}
              </button>
            );
          })}
        </div>

        {/* Two-Zone Interactive Sandbox */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Zone: Illustration / Blueprint + Mode Toggle + Timer */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#E2E2DC] p-3">
              <div className="flex flex-wrap items-center gap-1 bg-[#F6F6F3] p-1 border border-[#E2E2DC]">
                <button
                  type="button"
                  onClick={() => setViewMode('illustration')}
                  className={`px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                    viewMode === 'illustration'
                      ? 'bg-[#141413] text-[#C4F500]'
                      : 'text-[#575753] hover:text-[#141413]'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  Ilustrasi Ideal
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('blueprint')}
                  className={`px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                    viewMode === 'blueprint'
                      ? 'bg-[#0F766E] text-white'
                      : 'text-[#575753] hover:text-[#141413]'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  Blueprint Sendi
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('wrong')}
                  className={`px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                    viewMode === 'wrong'
                      ? 'bg-[#B91C1C] text-white'
                      : 'text-[#575753] hover:text-[#141413]'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  Kesalahan Umum
                </button>
              </div>

              <span className="font-mono text-xs text-[#575753] whitespace-nowrap">
                {guide.strapSetting}
              </span>
            </div>

            {viewMode === 'illustration' && (!imgError[guide.id] || hasVideo) ? (
              <div className="relative w-full aspect-[4/3] bg-[#E3E3E1] border border-[#141413] overflow-hidden flex items-center justify-center">
                {hasVideo && illustration.videoSrc ? (
                  <video
                    key={illustration.videoSrc}
                    src={illustration.videoSrc}
                    poster={illustration.src}
                    autoPlay={isVideoPlaying}
                    loop
                    muted
                    playsInline
                    onPlay={() => setIsVideoPlaying(true)}
                    onPause={() => setIsVideoPlaying(false)}
                    onError={() =>
                      setVideoError((prev) => ({ ...prev, [guide.id]: true }))
                    }
                    aria-label={illustration.alt}
                    className="w-full h-full object-contain"
                    ref={(el) => {
                      if (!el) return;
                      if (isVideoPlaying && el.paused) {
                        void el.play().catch(() => {});
                      } else if (!isVideoPlaying && !el.paused) {
                        el.pause();
                      }
                    }}
                  />
                ) : (
                  <img
                    src={activeImgSrc}
                    alt={illustration.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImgError((prev) => ({ ...prev, [guide.id]: true }))
                    }
                    className="w-full h-full object-contain"
                  />
                )}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="bg-white/95 border border-[#E2E2DC] px-2.5 py-1 font-mono text-[10px] font-bold text-[#0F766E]">
                    POSTUR IDEAL · {hasVideo ? 'VIDEO LOOP' : activeImgSrc.toLowerCase().endsWith('.gif') ? 'ANIMASI GIF' : 'REFERENSI ANATOMI'}
                  </span>
                  <div className="flex items-center gap-2">
                    {hasVideo && (
                      <button
                        type="button"
                        onClick={() => setIsVideoPlaying((p) => !p)}
                        className="pointer-events-auto bg-[#141413] text-[#C4F500] px-2.5 py-1 font-mono text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        {isVideoPlaying ? (
                          <>
                            <Pause className="w-3 h-3" aria-hidden="true" />
                            JEDA VIDEO
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3" aria-hidden="true" />
                            PUTAR VIDEO
                          </>
                        )}
                      </button>
                    )}
                    <span className="bg-white/95 border border-[#E2E2DC] px-2.5 py-1 font-mono text-[10px] text-[#575753]">
                      CALIS RINGS
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <RingDiagram
                id={guide.id}
                mode={viewMode === 'wrong' ? 'wrong' : 'correct'}
              />
            )}

            {/* Built-in Hold & Rest Timer */}
            <div className="bg-white border border-[#E2E2DC] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
              <div>
                <p className="font-mono text-[11px] text-[#575753]">
                  TIMER ISOMETRIK &amp; REST
                </p>
                <div className="flex items-baseline gap-3 mt-1">
                  <span
                    className={`font-mono text-3xl font-bold tabular-nums ${
                      secondsLeft === 0 ? 'text-[#0F766E]' : 'text-[#141413]'
                    }`}
                  >
                    {formatTime(secondsLeft)}
                  </span>
                  <span className="text-xs text-[#575753]">
                    {secondsLeft === 0
                      ? 'Waktu selesai'
                      : isRunning
                      ? 'Berjalan...'
                      : 'Siap'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {TIMER_PRESETS.map((p) => (
                  <button
                    key={p.seconds}
                    type="button"
                    onClick={() => handlePreset(p.seconds)}
                    className={`px-2.5 py-1.5 font-mono text-xs border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      presetSeconds === p.seconds
                        ? 'bg-[#C4F500] text-[#141413] border-[#141413] font-semibold'
                        : 'bg-[#F6F6F3] text-[#575753] border-[#E2E2DC] hover:text-[#141413]'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setIsRunning((r) => !r)}
                  className="px-3.5 py-1.5 bg-[#141413] text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-[#2a2a28] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  aria-label={isRunning ? 'Jeda timer' : 'Mulai timer'}
                >
                  {isRunning ? (
                    <>
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      Jeda
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      Mulai
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-2 border border-[#E2E2DC] bg-[#F6F6F3] text-[#141413] hover:border-[#141413] transition-colors cursor-pointer"
                  aria-label="Reset timer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Zone: Biomechanical Breakdown */}
          <div className="lg:col-span-5 bg-white border border-[#E2E2DC] p-6 space-y-6">
            <div>
              <p className="font-mono text-xs text-[#575753] mb-1.5">
                {guide.levelTag}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#141413]">
                {guide.title}
              </h3>
              <p className="text-sm text-[#575753] mt-2 leading-relaxed">
                {guide.summary}
              </p>
            </div>

            {/* Joint Alignment Matrix */}
            <div className="border-t border-[#E2E2DC] pt-4">
              <h4 className="font-mono text-xs font-semibold text-[#141413] mb-3">
                CHECKLIST SENDI IDEAL
              </h4>
              <dl className="space-y-2.5">
                {guide.idealJoints.map((j) => (
                  <div
                    key={j.label}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-3 text-sm pb-2 border-b border-[#F0F0EB] last:border-b-0 last:pb-0"
                  >
                    <dt className="font-semibold text-[#141413]">{j.label}</dt>
                    <dd className="sm:col-span-2 text-[#575753]">{j.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Dynamic Cueing Based on Posture Mode */}
            <div className="border-t border-[#E2E2DC] pt-4">
              {!isWrongMode ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[#0F766E]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs font-bold">
                      EKSEKUSI YANG BENAR
                    </span>
                  </div>
                  <ul className="space-y-2 text-sm text-[#141413]">
                    {guide.correctCues.map((cue, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="font-mono text-xs text-[#575753] mt-1">
                          0{idx + 1}
                        </span>
                        <span>{cue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[#B91C1C]">
                    <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs font-bold">
                      KESALAHAN YANG HARUS DIHINDARI
                    </span>
                  </div>
                  <ul className="space-y-2 text-sm text-[#141413]">
                    {guide.wrongCues.map((cue, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="font-mono text-xs text-[#B91C1C] mt-1">
                          ×
                        </span>
                        <span>{cue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Drill Fix Callout */}
            <div className="bg-[#F6F6F3] border border-[#E2E2DC] p-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#141413] mb-1">
                <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                DRILL KOREKSI CEPAT
              </div>
              <p className="text-sm text-[#575753] leading-relaxed">
                {guide.drillFix}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
