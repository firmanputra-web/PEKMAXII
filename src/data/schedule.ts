import { Clan } from './clans';
import { MainCategory } from './competitions';

export type ScheduleStatus = 'Akan Datang' | 'Berlangsung' | 'Selesai';

export interface ScheduleItem {
  id: string;
  date: string;
  time: string;
  category: MainCategory | null;
  competitionName: string;
  clans: Clan['id'][];
  venue: string;
  statusOrScore: string;
  statusType: ScheduleStatus | null;
}

export const SCHEDULE_SPREADSHEET_ID = '16uj10h1JZsU6SA6hrosHBK83ZyEGX_Mm';

export const SCHEDULE_SPREADSHEET_EMBED_URL = `https://docs.google.com/spreadsheets/d/${SCHEDULE_SPREADSHEET_ID}/preview?gid=1209393125#gid=1209393125`;

export const SCHEDULE_SHEETS: { date: string; gid: string }[] = [
  { date: '7 Januari 2027', gid: '1209393125' },
  { date: '8 Januari 2027', gid: '564385548' },
  { date: '9 Januari 2027', gid: '1645767682' },
  { date: '10 Januari 2027', gid: '2036175805' },
  { date: '15 Januari 2027', gid: '1697445085' },
  { date: '16 Januari 2027', gid: '1510738726' },
  { date: '17 Januari 2027', gid: '216391163' },
];

export function createEmptyDateRow(date: string, index: number): ScheduleItem {
  return {
    id: `sch-empty-${index + 1}`,
    date,
    time: '-',
    category: null,
    competitionName: '-',
    clans: [],
    venue: '-',
    statusOrScore: '-',
    statusType: null,
  };
}

export const SCHEDULE_DATA: ScheduleItem[] = SCHEDULE_SHEETS.map((sheet, idx) =>
  createEmptyDateRow(sheet.date, idx)
);

function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    if (ch === '"') {
      if (inQuotes && csvText[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      row.push(current.trim());
      current = '';
    } else if ((ch === '\n' || ch === '\r') && !inQuotes) {
      if (ch === '\r' && csvText[i + 1] === '\n') i++;
      row.push(current.trim());
      if (row.some((cell) => cell.length > 0)) {
        rows.push(row);
      }
      row = [];
      current = '';
    } else {
      current += ch;
    }
  }

  if (current.length > 0 || row.length > 0) {
    row.push(current.trim());
    if (row.some((cell) => cell.length > 0)) {
      rows.push(row);
    }
  }

  return rows;
}

function formatTimeWib(raw: string): string {
  const match = raw.trim().match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)$/i);
  if (!match) return raw.trim();
  let hour = Number.parseInt(match[1], 10);
  const minute = match[2];
  const period = match[3].toUpperCase();
  if (period === 'PM' && hour !== 12) hour += 12;
  if (period === 'AM' && hour === 12) hour = 0;
  return `${String(hour).padStart(2, '0')}.${minute}`;
}

function extractClans(text: string): Clan['id'][] {
  const lower = text.toLowerCase();
  const found: Clan['id'][] = [];
  if (lower.includes('solarix') || /\bap\b/.test(lower)) found.push('solarix');
  if (lower.includes('patronix') || /\basp\b/.test(lower)) found.push('patronix');
  if (lower.includes('vyridian') || /\bmap\b/.test(lower)) found.push('vyridian');
  if (lower.includes('levastra') || /\bmkn\b/.test(lower)) found.push('levastra');
  if (found.length === 0 && (lower.includes('seluruh klan') || lower.includes('semua klan'))) {
    return ['solarix', 'patronix', 'vyridian', 'levastra'];
  }
  return found;
}

function normalizeCategory(raw: string): MainCategory {
  const lower = raw.toLowerCase();
  if (lower.includes('akademik')) return 'akademik';
  if (lower.includes('seni')) return 'seni';
  return 'olahraga';
}

function detectStatusType(text: string): ScheduleStatus {
  const lower = text.toLowerCase();
  if (lower.includes('selesai') || lower.includes('menang') || /\d+\s*-\s*\d+/.test(lower)) {
    return 'Selesai';
  }
  if (lower.includes('berlangsung') || lower.includes('live')) {
    return 'Berlangsung';
  }
  return 'Akan Datang';
}

/**
 * Mem-parsing CSV dari Google Sheets untuk satu tab tanggal.
 * Hanya baris yang sudah memiliki jadwal pertandingan/klan di kolom Match atau sel kegiatan yang ditampilkan;
 * jika belum ada jadwal pertandingan pada tanggal tersebut, dikembalikan 1 baris strip (-).
 */
export function parseScheduleSheetCsv(
  csvText: string,
  dateLabel: string,
  dateIndex: number
): ScheduleItem[] {
  const rows = parseCsvRows(csvText);
  if (rows.length < 3) {
    return [createEmptyDateRow(dateLabel, dateIndex)];
  }

  const catRow = rows[0];
  const venueRow = rows[1];
  const items: ScheduleItem[] = [];

  for (let c = 2; c < venueRow.length; c++) {
    const venueHeader = (venueRow[c] || '').replace(/\s+/g, ' ').trim();
    if (!venueHeader || venueHeader.toLowerCase() === 'match') continue;

    let rawCategory = '';
    for (let k = c; k >= 2; k--) {
      if ((catRow[k] || '').trim()) {
        rawCategory = catRow[k].trim();
        break;
      }
    }
    const category = normalizeCategory(rawCategory);
    const hasMatchCol =
      c + 1 < venueRow.length && (venueRow[c + 1] || '').trim().toLowerCase() === 'match';

    let r = 2;
    while (r < rows.length) {
      const compText = (rows[r]?.[c] || '').replace(/\s+/g, ' ').trim();
      const matchText = hasMatchCol ? (rows[r]?.[c + 1] || '').replace(/\s+/g, ' ').trim() : '';

      const detectedClans = extractClans(`${matchText} ${compText}`);
      if (detectedClans.length > 0 && (compText || matchText)) {
        let rEnd = r;
        while (rEnd + 1 < rows.length) {
          const nextComp = (rows[rEnd + 1]?.[c] || '').replace(/\s+/g, ' ').trim();
          const nextMatch = hasMatchCol
            ? (rows[rEnd + 1]?.[c + 1] || '').replace(/\s+/g, ' ').trim()
            : '';
          if (nextComp === compText && nextMatch === matchText) {
            rEnd++;
          } else {
            break;
          }
        }

        const startWib = formatTimeWib(rows[r]?.[0] || '');
        const endWib = formatTimeWib(rows[rEnd]?.[1] || '');
        const timeRange = startWib && endWib ? `${startWib} – ${endWib} WIB` : '-';
        const statusText = matchText || 'Akan Datang';

        items.push({
          id: `sch-${dateIndex + 1}-${c}-${r}`,
          date: dateLabel,
          time: timeRange,
          category,
          competitionName: compText || '-',
          clans: detectedClans,
          venue: venueHeader,
          statusOrScore: statusText,
          statusType: detectStatusType(statusText),
        });

        r = rEnd + 1;
      } else {
        r++;
      }
    }
  }

  if (items.length === 0) {
    return [createEmptyDateRow(dateLabel, dateIndex)];
  }

  return items.sort((a, b) => a.time.localeCompare(b.time));
}
