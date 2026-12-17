/*
  Builds a one-page landscape PDF of a single calendar month, entirely in the
  browser, so the "Download as PDF" button can save a file directly instead of
  opening the print window. No libraries are used: the PDF is written by hand
  with the built-in Helvetica fonts.
*/
import type { CalendarEvent } from '../data/events';

const W = 792; // US Letter, landscape (points)
const H = 612;
const M = 36;
const WEEKDAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

// Helvetica character widths (1/1000 em) for ASCII 32-126.
const HELV = [
  278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278,
  556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556,
  1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778,
  667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556,
  333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556,
  556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584,
];

const pad = (n: number) => String(n).padStart(2, '0');

const ascii = (s: string) =>
  s
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2026/g, '...')
    .replace(/[^\x20-\x7E]/g, '');

const esc = (s: string) => ascii(s).replace(/([\\()])/g, '\\$1');

function textWidth(s: string, size: number, bold = false) {
  let w = 0;
  for (const ch of ascii(s)) w += HELV[ch.charCodeAt(0) - 32] ?? 556;
  return (w / 1000) * size * (bold ? 1.06 : 1);
}

function wrap(text: string, size: number, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (let word of ascii(text).split(/\s+/).filter(Boolean)) {
    // Break words that are too long for one line.
    while (textWidth(word, size) > maxWidth) {
      let cut = word.length - 1;
      while (cut > 1 && textWidth(word.slice(0, cut), size) > maxWidth) cut--;
      if (line) {
        lines.push(line);
        line = '';
      }
      lines.push(word.slice(0, cut));
      word = word.slice(cut);
    }
    const attempt = line ? `${line} ${word}` : word;
    if (line && textWidth(attempt, size) > maxWidth) {
      lines.push(line);
      line = word;
    } else line = attempt;
  }
  if (line) lines.push(line);
  return lines;
}

const timeLabel = (e: CalendarEvent) =>
  e.time ? (e.endTime ? `${e.time} - ${e.endTime}` : e.time) : 'All day';

interface Logo {
  bytes: Uint8Array;
  w: number;
  h: number;
}

async function loadLogo(): Promise<Logo | undefined> {
  try {
    const img = new Image();
    img.src = '/NSC_Logo.png';
    await img.decode();
    const h = 160;
    const w = Math.round((img.naturalWidth / img.naturalHeight) * h);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    const binary = atob(canvas.toDataURL('image/jpeg', 0.92).split(',')[1]);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return { bytes, w, h };
  } catch {
    return undefined; // The PDF is still produced, just without the logo.
  }
}

function drawPage(year: number, month: number, monthName: string, events: CalendarEvent[], logo?: Logo): string {
  const ops: string[] = [];
  const y = (top: number) => (H - top).toFixed(2); // convert from "distance from top"
  const n = (v: number) => v.toFixed(2);
  const gray = (g: number) => `${g} ${g} ${g}`;

  const text = (s: string, x: number, top: number, size: number, opts: { bold?: boolean; color?: string } = {}) =>
    ops.push(`BT /${opts.bold ? 'F2' : 'F1'} ${size} Tf ${opts.color ?? '0 0 0'} rg ${n(x)} ${y(top)} Td (${esc(s)}) Tj ET`);
  const rect = (x: number, top: number, w: number, h: number, mode: 'f' | 'S', color: string, lw = 0.5) =>
    ops.push(
      mode === 'f'
        ? `${color} rg ${n(x)} ${y(top + h)} ${n(w)} ${n(h)} re f`
        : `${color} RG ${lw} w ${n(x)} ${y(top + h)} ${n(w)} ${n(h)} re S`,
    );

  // Header: logo + club name on the left, month on the right.
  let nameX = M;
  if (logo) {
    const lh = 34;
    const lw = (logo.w / logo.h) * lh;
    ops.push(`q ${n(lw)} 0 0 ${n(lh)} ${n(M)} ${y(M + lh)} cm /Im1 Do Q`);
    nameX = M + lw + 9;
  }
  text('NATIONAL SECURITY CLUB', nameX, M + 14, 13, { bold: true });
  text('University of Florida', nameX, M + 27, 9, { color: gray(0.4) });
  const title = `${monthName.toUpperCase()} ${year}`;
  text(title, W - M - textWidth(title, 20, true), M + 26, 20, { bold: true });

  // Grid.
  const gridTop = M + 48;
  const weekdayH = 18;
  const gridBottom = H - M - 12;
  const lead = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const rows = Math.ceil((lead + daysInMonth) / 7);
  const cellW = (W - 2 * M) / 7;
  const cellH = (gridBottom - gridTop - weekdayH) / rows;

  WEEKDAYS.forEach((day, i) => {
    const x = M + i * cellW;
    rect(x, gridTop, cellW, weekdayH, 'f', gray(0.93));
    rect(x, gridTop, cellW, weekdayH, 'S', gray(0.7));
    text(day, x + (cellW - textWidth(day, 7.5, true)) / 2, gridTop + 12, 7.5, { bold: true });
  });

  const byDate = new Map<string, CalendarEvent[]>();
  events.forEach((e) => byDate.set(e.date, [...(byDate.get(e.date) ?? []), e]));

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < 7; c++) {
      const date = new Date(year, month, 1 - lead + r * 7 + c);
      const inMonth = date.getMonth() === month;
      const x = M + c * cellW;
      const top = gridTop + weekdayH + r * cellH;

      if (!inMonth) rect(x, top, cellW, cellH, 'f', gray(0.96));
      rect(x, top, cellW, cellH, 'S', gray(0.7));

      const num = String(date.getDate());
      text(num, x + cellW - 5 - textWidth(num, 9, true), top + 11, 9, {
        bold: true,
        color: inMonth ? '0 0 0' : gray(0.6),
      });
      if (!inMonth) continue;

      const key = `${year}-${pad(month + 1)}-${pad(date.getDate())}`;
      const list = byDate.get(key) ?? [];
      const size = 7.5;
      const line = 9;
      let cursor = top + 15;
      for (let i = 0; i < list.length; i++) {
        const e = list[i];
        const lines = wrap(e.title, size, cellW - 14);
        const boxH = (lines.length + 1) * line + 5;
        if (cursor + boxH > top + cellH - 2) {
          const left = list.length - i;
          if (cursor + line <= top + cellH - 1) text(`+${left} more`, x + 4, cursor + 6, 6.5, { color: gray(0.4) });
          break;
        }
        rect(x + 3, cursor, cellW - 6, boxH, 'S', '0 0 0', 0.6);
        rect(x + 3, cursor, 2, boxH, 'f', '0.98 0.275 0.086');
        lines.forEach((l, li) => text(l, x + 8, cursor + 9 + li * line, size, { bold: true }));
        text(timeLabel(e), x + 8, cursor + 9 + lines.length * line, size, { color: gray(0.35) });
        cursor += boxH + 3;
      }
    }
  }

  text('ufnsc.org', M, H - M + 2, 7, { color: gray(0.5) });
  return ops.join('\n');
}

function assemble(content: string, logo?: Logo): Uint8Array {
  const enc = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [];
  let offset = 0;
  const push = (data: string | Uint8Array) => {
    const bytes = typeof data === 'string' ? enc.encode(data) : data;
    chunks.push(bytes);
    offset += bytes.length;
  };
  const object = (num: number, dict: string, stream?: Uint8Array) => {
    offsets[num] = offset;
    push(`${num} 0 obj\n${dict}\n`);
    if (stream) {
      push('stream\n');
      push(stream);
      push('\nendstream\n');
    }
    push('endobj\n');
  };

  const contentBytes = enc.encode(content);
  push('%PDF-1.4\n');
  object(1, '<< /Type /Catalog /Pages 2 0 R >>');
  object(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  object(
    3,
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >>${
      logo ? ' /XObject << /Im1 7 0 R >>' : ''
    } >> >>`,
  );
  object(4, `<< /Length ${contentBytes.length} >>`, contentBytes);
  object(5, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  object(6, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  if (logo) {
    object(
      7,
      `<< /Type /XObject /Subtype /Image /Width ${logo.w} /Height ${logo.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${logo.bytes.length} >>`,
      logo.bytes,
    );
  }

  const count = logo ? 8 : 7;
  const xref = offset;
  let table = `xref\n0 ${count}\n0000000000 65535 f \n`;
  for (let i = 1; i < count; i++) table += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  push(`${table}trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);

  const out = new Uint8Array(offset);
  let pos = 0;
  chunks.forEach((chunk) => {
    out.set(chunk, pos);
    pos += chunk.length;
  });
  return out;
}

/** Saves the given month as NSC_<Month>.pdf (e.g. NSC_December.pdf). */
export async function downloadMonthPdf(year: number, month: number, monthName: string, events: CalendarEvent[]) {
  const logo = await loadLogo();
  const prefix = `${year}-${pad(month + 1)}-`;
  const pdf = assemble(
    drawPage(year, month, monthName, events.filter((e) => e.date.startsWith(prefix)), logo),
    logo,
  );

  const url = URL.createObjectURL(new Blob([pdf as BlobPart], { type: 'application/pdf' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `NSC_${monthName}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
