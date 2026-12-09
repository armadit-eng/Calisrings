import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import {
  DifficultyLevelId,
  LEVEL_UP_CRITERIA,
  PROGRESSION_PATHS,
  RINGS_FAQ,
} from '../data/ringsCurriculum';

interface ProgressionAndFaqProps {
  onJumpToPhase: (phaseId: DifficultyLevelId) => void;
}

const PHASE_REF_MAP: Record<string, DifficultyLevelId> = {
  'Fase 1': 'fase-1',
  'Fase 2': 'fase-2',
  'Fase 3': 'fase-3',
  'Fase 4': 'fase-4',
};

export const ProgressionAndFaq: React.FC<ProgressionAndFaqProps> = ({
  onJumpToPhase,
}) => {
  const [selectedPathId, setSelectedPathId] = useState<string>(
    PROGRESSION_PATHS[0].id
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activePath =
    PROGRESSION_PATHS.find((p) => p.id === selectedPathId) ??
    PROGRESSION_PATHS[0];

  return (
    <>
      {/* Progression Skill Trees */}
      <section id="progresi" className="py-16 border-b border-[#E2E2DC]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#575753] mb-2">
                PETA PERJALANAN SKILL · LEVEL 1 HINGGA LEVEL 4
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#141413]">
                Panduan Progresi Skill
              </h2>
            </div>
            <p className="text-sm text-[#575753] max-w-md leading-relaxed">
              Setiap skill besar dibangun bertahap dari fondasi aman. Pilih jalur skill di bawah untuk melihat tolok ukur sebelum naik tangga.
            </p>
          </div>

          {/* Path Selector */}
          <div className="flex flex-wrap gap-2 mb-6">
            {PROGRESSION_PATHS.map((path) => {
              const active = path.id === activePath.id;
              return (
                <button
                  key={path.id}
                  type="button"
                  onClick={() => setSelectedPathId(path.id)}
                  className={`px-4 py-2 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#C4F500] text-[#141413] border-[#141413]'
                      : 'bg-white text-[#141413] border-[#E2E2DC] hover:border-[#141413]'
                  }`}
                >
                  {path.title}
                </button>
              );
            })}
          </div>

          {/* Active Progression Ladder */}
          <div className="bg-white border border-[#E2E2DC] p-6 mb-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E2E2DC] mb-6">
              <div>
                <span className="font-mono text-xs text-[#575753]">
                  TARGET SKILL AKHIR · {activePath.title.toUpperCase()}
                </span>
                <h3 className="font-display text-2xl font-extrabold text-[#141413] mt-0.5">
                  {activePath.targetSkill}
                </h3>
              </div>
              <p className="text-xs text-[#575753] max-w-md bg-[#F6F6F3] border border-[#E2E2DC] p-3 leading-relaxed">
                <span className="font-mono font-bold text-[#141413]">ATURAN UTAMA: </span>
                {activePath.keyRule}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {activePath.steps.map((step, idx) => {
                const targetPhase = PHASE_REF_MAP[step.phaseRef] ?? 'fase-1';
                return (
                  <div
                    key={step.level}
                    className="border border-[#E2E2DC] bg-[#F6F6F3] p-4 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-xs mb-2">
                        <span className="font-bold text-[#141413]">
                          LVL 0{step.level}
                        </span>
                        <span className="text-[#575753]">{step.phaseRef}</span>
                      </div>
                      <h4 className="font-display text-base font-bold text-[#141413] leading-snug">
                        {step.name}
                      </h4>
                    </div>

                    <div className="pt-3 border-t border-[#E2E2DC] space-y-2.5">
                      <div>
                        <div className="font-mono text-[10px] text-[#787872]">
                          SYARAT NAIK LEVEL
                        </div>
                        <div className="font-mono text-xs font-semibold text-[#141413] tabular-nums">
                          {step.benchmark}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onJumpToPhase(targetPhase)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] hover:underline cursor-pointer"
                      >
                        Buka {step.phaseRef}
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Kapan Naik Level Table */}
          <div>
            <h3 className="font-display text-xl font-bold text-[#141413] mb-4">
              Kapan Harus Naik Level?
            </h3>
            <div className="overflow-x-auto border border-[#E2E2DC] bg-white">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#141413] text-white font-mono text-xs">
                    <th className="py-3 px-4 font-semibold">TIPE LATIHAN</th>
                    <th className="py-3 px-4 font-semibold">KRITERIA NAIK LEVEL</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E2DC]">
                  {LEVEL_UP_CRITERIA.map((item) => (
                    <tr key={item.type}>
                      <td className="py-3 px-4 font-semibold text-[#141413] whitespace-nowrap">
                        {item.type}
                      </td>
                      <td className="py-3 px-4 text-[#575753] leading-relaxed">
                        {item.criteria}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 border-b border-[#E2E2DC]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-8">
            <p className="font-mono text-xs tracking-wider text-[#575753] mb-2">
              CATATAN PRAKTIS &amp; KESELAMATAN SENDI
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#141413]">
              Pertanyaan Umum Gymnastic Rings
            </h2>
          </div>

          <div className="bg-white border border-[#E2E2DC] divide-y divide-[#E2E2DC]">
            {RINGS_FAQ.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#F6F6F3] transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-base font-bold text-[#141413]">
                      {item.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#575753] shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#575753] shrink-0" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#575753] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
