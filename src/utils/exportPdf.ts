import { jsPDF } from 'jspdf';
import {
  CORE_COMPRESSION_PROTOCOL,
  CORE_PRINCIPLES,
  MOBILITY_ROM_PROTOCOL,
  PHASES,
  PROGRESSION_PATHS,
  STRAP_HEIGHT_GUIDE,
  WARMUP_PROTOCOL,
} from '../data/ringsCurriculum';

export type PdfExportResult = 'downloaded' | 'shared' | 'opened';

export async function exportCalisRingsPdf(): Promise<PdfExportResult> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const addHeaderBar = (title: string, subtitle?: string) => {
    ensureSpace(18);
    doc.setFillColor(20, 20, 19);
    doc.rect(margin, y, contentWidth, 10, 'F');
    doc.setFillColor(196, 245, 0);
    doc.rect(margin, y, 3, 10, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(255, 255, 255);
    doc.text(title, margin + 6, y + 6.7);
    y += 13;

    if (subtitle) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(87, 87, 83);
      const lines = doc.splitTextToSize(subtitle, contentWidth);
      doc.text(lines, margin, y);
      y += lines.length * 4.2 + 3;
    }
  };

  const addWrappedText = (
    text: string,
    opts?: { bold?: boolean; size?: number; color?: [number, number, number]; indent?: number; spaceAfter?: number }
  ) => {
    const size = opts?.size ?? 9;
    const indent = opts?.indent ?? 0;
    const color = opts?.color ?? [20, 20, 19];
    doc.setFont('helvetica', opts?.bold ? 'bold' : 'normal');
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, contentWidth - indent);
    ensureSpace(lines.length * (size * 0.45) + 2);
    doc.text(lines, margin + indent, y);
    y += lines.length * (size * 0.45) + (opts?.spaceAfter ?? 2);
  };

  // Cover Header
  doc.setFillColor(196, 245, 0);
  doc.rect(0, 0, pageWidth, 4, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(87, 87, 83);
  doc.text('CALIS RINGS  |  PANDUAN LATIHAN GYMNASTIC RINGS', margin, 16);

  doc.setFontSize(26);
  doc.setTextColor(20, 20, 19);
  doc.text('CALIS RINGS PROGRAM', margin, 28);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(87, 87, 83);
  const intro =
    'Kurikulum latihan gymnastic rings bertahap dari Beginner hingga Pro (4 Fase) lengkap dengan panduan teknik biomekanik yang benar, manajemen tendon, dan peta progresi skill.';
  const introLines = doc.splitTextToSize(intro, contentWidth);
  doc.text(introLines, margin, 35);
  y = 35 + introLines.length * 4.8 + 6;

  // Core Principles
  addHeaderBar('01. PRINSIP DASAR LATIHAN GYMNASTIC RINGS');
  CORE_PRINCIPLES.forEach((p) => {
    addWrappedText(`${p.index}. ${p.title}`, { bold: true, size: 9.5, spaceAfter: 1 });
    addWrappedText(p.body, { size: 8.5, color: [87, 87, 83], indent: 4, spaceAfter: 3 });
  });

  // Strap Height & Warm-Up
  addHeaderBar('02. SETTING TINGGI STRAP & WARM-UP WAJIB');
  STRAP_HEIGHT_GUIDE.forEach((s) => {
    addWrappedText(`${s.name} (${s.measurement})`, { bold: true, size: 9, spaceAfter: 1 });
    addWrappedText(`Kegunaan: ${s.usage}`, { size: 8.5, color: [87, 87, 83], indent: 4, spaceAfter: 2.5 });
  });

  y += 2;
  addWrappedText('Protokol Warm-Up (~10 Menit sebelum menyentuh ring):', {
    bold: true,
    size: 9.5,
    spaceAfter: 2,
  });
  WARMUP_PROTOCOL.forEach((w) => {
    addWrappedText(
      `- ${w.name} (${w.sets} set x ${w.duration}): ${w.note}`,
      { size: 8.5, color: [87, 87, 83], indent: 2, spaceAfter: 1.8 }
    );
  });

  y += 3;
  addHeaderBar(
    '03. MOBILITAS & STRETCHING (RANGE OF MOTION)',
    'Dilakukan di hari istirahat aktif atau sesudah sesi untuk membuka hamstring, panggul, bahu, dan pergelangan tangan.'
  );
  MOBILITY_ROM_PROTOCOL.forEach((m, idx) => {
    ensureSpace(16);
    addWrappedText(
      `${idx + 1}. ${m.name}  |  ${m.sets} set x ${m.duration}  |  ${m.frequency}`,
      { bold: true, size: 8.8, spaceAfter: 1 }
    );
    addWrappedText(`Target: ${m.targetArea}  |  Transfer Skill: ${m.skillTransfer}`, {
      size: 8.1,
      color: [15, 118, 110],
      indent: 3,
      spaceAfter: 1,
    });
    addWrappedText(`${m.cues} (Regresi: ${m.regression})`, {
      size: 8.1,
      color: [87, 87, 83],
      indent: 3,
      spaceAfter: 2.5,
    });
  });

  y += 2;
  addHeaderBar(
    '04. CORE COMPRESSION LANTAI (NON-RINGS)',
    'Mengisolasi kekuatan perut bawah dan hip flexor di lantai tanpa kelelahan bahu atau grip.'
  );
  CORE_COMPRESSION_PROTOCOL.forEach((c, idx) => {
    ensureSpace(16);
    addWrappedText(
      `${idx + 1}. ${c.name}  |  ${c.sets} set x ${c.repsOrHold}  |  Rest ${c.rest}`,
      { bold: true, size: 8.8, spaceAfter: 1 }
    );
    addWrappedText(`Transfer Skill: ${c.skillTransfer}`, {
      size: 8.1,
      color: [15, 118, 110],
      indent: 3,
      spaceAfter: 1,
    });
    addWrappedText(c.cues, {
      size: 8.1,
      color: [20, 20, 19],
      indent: 3,
      spaceAfter: 1,
    });
    addWrappedText(`Hindari: ${c.commonMistake}  |  Progresi: ${c.progression}`, {
      size: 8,
      color: [87, 87, 83],
      indent: 3,
      spaceAfter: 2.5,
    });
  });

  // 4 Phases Curriculum
  PHASES.forEach((phase) => {
    doc.addPage();
    y = margin;
    addHeaderBar(
      `FASE ${phase.number}: ${phase.name.toUpperCase()} (${phase.weeks})`,
      phase.summary
    );

    addWrappedText('Goal Kelulusan Fase:', { bold: true, size: 9.5, spaceAfter: 1.5 });
    phase.goals.forEach((g) => {
      addWrappedText(`[ ] ${g.text}`, { size: 8.5, indent: 3, spaceAfter: 1.5 });
    });
    y += 2;

    phase.sessions.forEach((sess) => {
      ensureSpace(22);
      doc.setFillColor(246, 246, 243);
      doc.rect(margin, y, contentWidth, 7, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(20, 20, 19);
      doc.text(
        `Hari ${sess.dayCode} (${sess.dayLabel}) - ${sess.title} [${sess.duration}]`,
        margin + 2.5,
        y + 4.8
      );
      y += 9;

      sess.exercises.forEach((ex, idx) => {
        ensureSpace(24);
        addWrappedText(
          `${idx + 1}. ${ex.name}  |  ${ex.sets} set x ${ex.repsOrDuration}  |  Tempo ${ex.tempo}  |  Rest ${ex.rest}  |  Strap: ${ex.strapHeight}`,
          { bold: true, size: 8.8, spaceAfter: 1 }
        );
        addWrappedText(`Teknik Benar: ${ex.techniqueCues.join(' ')}`, {
          size: 8.2,
          color: [15, 118, 110],
          indent: 3,
          spaceAfter: 1,
        });
        addWrappedText(`Hindari: ${ex.commonMistake}`, {
          size: 8.2,
          color: [185, 28, 28],
          indent: 3,
          spaceAfter: 1,
        });
        addWrappedText(`Regresi: ${ex.regression}  |  Progresi: ${ex.progression}`, {
          size: 8,
          color: [87, 87, 83],
          indent: 3,
          spaceAfter: 3,
        });
      });
    });
  });

  // Progression Paths
  doc.addPage();
  y = margin;
  addHeaderBar('PETA PROGRESI SKILL (LEVEL 1 - LEVEL 4)');
  PROGRESSION_PATHS.forEach((path) => {
    addWrappedText(`${path.title} -> Target: ${path.targetSkill}`, {
      bold: true,
      size: 9.5,
      spaceAfter: 1,
    });
    addWrappedText(`Aturan: ${path.keyRule}`, {
      size: 8.3,
      color: [87, 87, 83],
      indent: 3,
      spaceAfter: 1.5,
    });
    path.steps.forEach((st) => {
      addWrappedText(
        `Level ${st.level} (${st.phaseRef}): ${st.name} — Syarat: ${st.benchmark}`,
        { size: 8.3, indent: 4, spaceAfter: 1.2 }
      );
    });
    y += 2.5;
  });

  // Page numbers
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(120, 120, 114);
    doc.text(
      `CALIS RINGS · Halaman ${i} / ${totalPages}`,
      pageWidth - margin,
      pageHeight - 8,
      { align: 'right' }
    );
  }

  const filename = 'CALIS-RINGS-Panduan-Latihan.pdf';
  const blob = doc.output('blob');
  const file = new File([blob], filename, { type: 'application/pdf' });

  // Prefer native Android/mobile share sheet when supported in WebView/APK/mobile Chrome
  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        title: 'CALIS RINGS — Panduan Latihan Gymnastic Rings',
        files: [file],
      });
      return 'shared';
    } catch {
      // Fallback to direct download if user cancels or share fails
    }
  }

  try {
    doc.save(filename);
    return 'downloaded';
  } catch {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 5000);
    return 'opened';
  }
}
