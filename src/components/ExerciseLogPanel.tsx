import React, { useState } from 'react';
import { History, Plus, Trash2 } from 'lucide-react';
import { WorkoutLogEntry } from '../utils/workoutStorage';

interface ExerciseLogPanelProps {
  exerciseId: string;
  defaultSets: string;
  defaultTarget: string;
  entries: WorkoutLogEntry[];
  onAddLog: (
    exerciseId: string,
    payload: { sets: string; result: string; note?: string }
  ) => void;
  onDeleteLog: (exerciseId: string, entryId: string) => void;
  compact?: boolean;
}

export const ExerciseLogPanel: React.FC<ExerciseLogPanelProps> = ({
  exerciseId,
  defaultSets,
  defaultTarget,
  entries,
  onAddLog,
  onDeleteLog,
  compact = false,
}) => {
  const [sets, setSets] = useState(defaultSets);
  const [result, setResult] = useState('');
  const [note, setNote] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanResult = result.trim();
    if (!cleanResult) return;
    onAddLog(exerciseId, {
      sets: sets.trim() || defaultSets,
      result: cleanResult,
      note: note.trim() || undefined,
    });
    setResult('');
    setNote('');
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div
      className={`border border-[#E2E2DC] bg-[#F6F6F3] ${
        compact ? 'p-3.5' : 'p-4'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="font-mono text-[11px] font-bold text-[#141413] inline-flex items-center gap-1.5">
          <History className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
          CATATAN PROGRES
        </span>
        {entries.length > 0 && (
          <span className="font-mono text-[10px] text-[#575753] tabular-nums">
            {entries.length} riwayat
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="grid grid-cols-12 gap-2">
          <input
            type="text"
            value={sets}
            onChange={(e) => setSets(e.target.value)}
            placeholder="Set"
            aria-label="Jumlah set"
            className="col-span-3 px-2.5 py-2 bg-white border border-[#E2E2DC] focus:border-[#141413] focus:outline-none text-xs font-mono text-[#141413]"
          />
          <input
            type="text"
            value={result}
            onChange={(e) => setResult(e.target.value)}
            placeholder={`Hasil (mis. ${defaultTarget})`}
            aria-label="Hasil repetisi atau durasi"
            className="col-span-9 px-2.5 py-2 bg-white border border-[#E2E2DC] focus:border-[#141413] focus:outline-none text-xs text-[#141413]"
          />
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Catatan (opsional: sudut strap, rasa ringan/berat)"
            aria-label="Catatan latihan opsional"
            className="flex-1 min-w-0 px-2.5 py-2 bg-white border border-[#E2E2DC] focus:border-[#141413] focus:outline-none text-xs text-[#141413]"
          />
          <button
            type="submit"
            disabled={!result.trim()}
            className="px-3 py-2 bg-[#141413] text-[#C4F500] text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            {savedNotice ? 'Tersimpan' : 'Simpan'}
          </button>
        </div>
      </form>

      {entries.length > 0 && (
        <ul className="mt-3 pt-2.5 border-t border-[#E2E2DC] space-y-1.5 max-h-40 overflow-y-auto">
          {entries.slice(0, 5).map((entry) => (
            <li
              key={entry.id}
              className="flex items-start justify-between gap-2 bg-white border border-[#E2E2DC] px-2.5 py-1.5 text-xs"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-1.5 font-mono text-[10px] text-[#575753]">
                  <span className="tabular-nums">{entry.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold text-[#141413]">
                    {entry.sets} set
                  </span>
                </div>
                <div className="font-semibold text-[#141413] break-words">
                  {entry.result}
                </div>
                {entry.note && (
                  <div className="text-[11px] text-[#575753] leading-snug mt-0.5">
                    {entry.note}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => onDeleteLog(exerciseId, entry.id)}
                className="text-[#787872] hover:text-[#B91C1C] p-1 shrink-0 cursor-pointer"
                aria-label={`Hapus catatan tanggal ${entry.date}`}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
