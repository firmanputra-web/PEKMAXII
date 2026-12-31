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

export const SCHEDULE_SPREADSHEET_EMBED_URL = `https://docs.google.com/spreadsheets/d/${SCHEDULE_SPREADSHEET_ID}/preview?gid=564385548#gid=564385548`;

export const SCHEDULE_SHEETS: { date: string; gid: string }[] = [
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

export interface ScheduleCompetitionOption {
  id: string;
  label: string;
  compactTerms: string[];
  wordRegex?: RegExp;
  matchVenueTennis?: boolean;
}

export const SCHEDULE_COMPETITION_GROUPS: {
  category: MainCategory;
  label: string;
  items: ScheduleCompetitionOption[];
}[] = [
  {
    category: 'akademik',
    label: 'Akademik',
    items: [
      {
        id: 'vov',
        label: 'Voice of Vision (VoV)',
        compactTerms: ['voiceofvision'],
        wordRegex: /\bvov\b/i,
      },
      {
        id: 'ignite',
        label: 'IGNITE',
        compactTerms: ['ignite', 'innovationgrowth'],
      },
      {
        id: 'beyond-horizon',
        label: 'Beyond Horizon',
        compactTerms: ['beyondhorizon', 'beyonhorizon'],
      },
      {
        id: 'brainwave',
        label: 'Brainwave',
        compactTerms: ['brainwave', 'brainwaive'],
      },
    ],
  },
  {
    category: 'olahraga',
    label: 'Olahraga',
    items: [
      {
        id: 'badminton',
        label: 'Badminton',
        compactTerms: ['badminton', 'badmington', 'bulutangkis'],
      },
      {
        id: 'basket',
        label: 'Basket',
        compactTerms: ['basket'],
      },
      {
        id: 'voli',
        label: 'Voli',
        compactTerms: ['voli', 'volley', 'volly'],
      },
      {
        id: 'futsal',
        label: 'Futsal',
        compactTerms: ['futsal'],
      },
      {
        id: 'minsoc',
        label: 'Minsoc',
        compactTerms: ['minsoc', 'minisoccer', 'minisoocer'],
      },
      {
        id: 'tenis-meja',
        label: 'Tenis Meja',
        compactTerms: ['tenismeja', 'tennismeja', 'pingpong'],
      },
      {
        id: 'tenis-lapangan',
        label: 'Tenis Lapangan',
        compactTerms: ['tenislapangan', 'tennislapangan'],
        matchVenueTennis: true,
      },
      {
        id: 'mlbb',
        label: 'Mobile Legends (MLBB)',
        compactTerms: ['mlbb', 'mobilelegends', 'mobilelegend'],
      },
      {
        id: 'fifa',
        label: 'FIFA',
        compactTerms: ['fifa'],
      },
      {
        id: 'catur',
        label: 'Catur',
        compactTerms: ['catur', 'chess'],
      },
      {
        id: 'local-pentathlon',
        label: 'Local Pentathlon',
        compactTerms: ['pentathlon', 'petathlon', 'pentatlon', 'petatlon'],
      },
      {
        id: 'atletik',
        label: 'Atletik',
        compactTerms: ['atletik', 'athletic', 'running'],
      },
    ],
  },
  {
    category: 'seni',
    label: 'Seni',
    items: [
      {
        id: 'soundwave-jam',
        label: 'Soundwave Jam',
        compactTerms: ['soundwave'],
      },
      {
        id: 'vocalitera-fiesta',
        label: 'Vocalitera Fiesta',
        compactTerms: ['vocalitera', 'vokalitera'],
      },
      {
        id: 'music-cover',
        label: 'Music Cover',
        compactTerms: ['musiccover', 'coverlagu'],
      },
      {
        id: 'fusion-dance',
        label: 'Fusion Dance',
        compactTerms: ['fusiondance', 'fushiondance'],
      },
      {
        id: 'flashmob',
        label: 'Flashmob',
        compactTerms: ['flashmob'],
      },
      {
        id: 'kabaret',
        label: 'Kabaret',
        compactTerms: ['kabaret', 'cabaret'],
      },
      {
        id: 'short-movie',
        label: 'Short Movie',
        compactTerms: ['shortmovie'],
      },
      {
        id: 'ior',
        label: 'Insignia of The Realm (IOR)',
        compactTerms: ['insignia'],
        wordRegex: /\bior\b/i,
      },
      {
        id: 'pic-pop-post',
        label: 'Pic, Pop, and Post',
        compactTerms: ['picpop', 'picandpost', 'pembuatanpop', 'votingpop'],
      },
    ],
  },
];

function normalizeCompactText(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function matchesCompetitionOption(
  competitionName: string,
  venue: string,
  option: ScheduleCompetitionOption
): boolean {
  const compactComp = normalizeCompactText(competitionName);
  if (option.compactTerms.some((term) => compactComp.includes(term))) {
    return true;
  }
  if (option.wordRegex && option.wordRegex.test(competitionName)) {
    return true;
  }
  if (option.matchVenueTennis) {
    const venueLower = venue.toLowerCase();
    const isTennisVenue =
      (venueLower.includes('tennis') || venueLower.includes('tenis')) &&
      !venueLower.includes('meja');
    if (isTennisVenue && /\b(gpa|gpi|gc)\b/i.test(competitionName)) {
      return true;
    }
  }
  return false;
}

function resolveScheduleCategory(
  competitionName: string,
  venue: string,
  fallbackCategory: MainCategory
): MainCategory {
  for (const group of SCHEDULE_COMPETITION_GROUPS) {
    if (group.items.some((opt) => matchesCompetitionOption(competitionName, venue, opt))) {
      return group.category;
    }
  }
  return fallbackCategory;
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

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/p>\s*<p[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number.parseInt(dec, 10)))
    .replace(/\s+/g, ' ')
    .trim();
}

function parseHtmlTableToGrid(htmlText: string): string[][] {
  const tbodyMatch = htmlText.match(/<tbody>([\s\S]*?)<\/tbody>/i);
  if (!tbodyMatch) return [];

  const grid: string[][] = [];
  const rowMatches = tbodyMatch[1].match(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi) ?? [];

  for (let r = 0; r < rowMatches.length; r++) {
    if (!grid[r]) grid[r] = [];
    const cellMatches = rowMatches[r].match(/<td\b[^>]*>[\s\S]*?<\/td>/gi) ?? [];
    let c = 0;

    for (const cellHtml of cellMatches) {
      const openTagMatch = cellHtml.match(/^<td\b([^>]*)>/i);
      const attrs = openTagMatch?.[1] ?? '';
      if (/freezebar-cell/i.test(attrs)) {
        continue;
      }

      while (grid[r][c] !== undefined) {
        c++;
      }

      const colspanMatch = attrs.match(/\bcolspan\s*=\s*["']?(\d+)/i);
      const rowspanMatch = attrs.match(/\browspan\s*=\s*["']?(\d+)/i);
      const colspan = colspanMatch ? Math.max(1, Number.parseInt(colspanMatch[1], 10)) : 1;
      const rowspan = rowspanMatch ? Math.max(1, Number.parseInt(rowspanMatch[1], 10)) : 1;

      const innerHtml = cellHtml.replace(/^<td\b[^>]*>/i, '').replace(/<\/td>$/i, '');
      const value = decodeHtmlEntities(innerHtml);

      for (let dr = 0; dr < rowspan; dr++) {
        if (!grid[r + dr]) grid[r + dr] = [];
        for (let dc = 0; dc < colspan; dc++) {
          grid[r + dr][c + dc] = value;
        }
      }

      c += colspan;
    }
  }

  return grid;
}

function parseScheduleGrid(
  rows: string[][],
  dateLabel: string,
  dateIndex: number
): ScheduleItem[] {
  if (rows.length < 3) {
    return [createEmptyDateRow(dateLabel, dateIndex)];
  }

  const catRow = rows[0] ?? [];
  const venueRow = rows[1] ?? [];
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
    const columnFallbackCategory = normalizeCategory(rawCategory);
    const hasMatchCol =
      c + 1 < venueRow.length && (venueRow[c + 1] || '').trim().toLowerCase() === 'match';

    let r = 2;
    while (r < rows.length) {
      const compText = (rows[r]?.[c] || '').replace(/\s+/g, ' ').trim();
      const matchText = hasMatchCol ? (rows[r]?.[c + 1] || '').replace(/\s+/g, ' ').trim() : '';

      if (compText || matchText) {
        let rEnd = r;
        while (rEnd + 1 < rows.length) {
          const nextComp = (rows[rEnd + 1]?.[c] || '').replace(/\s+/g, ' ').trim();
          const nextMatch = hasMatchCol
            ? (rows[rEnd + 1]?.[c + 1] || '').replace(/\s+/g, ' ').trim()
            : '';
          if (
            nextComp.toLowerCase() === compText.toLowerCase() &&
            nextMatch.toLowerCase() === matchText.toLowerCase()
          ) {
            rEnd++;
          } else {
            break;
          }
        }

        const detectedClans = extractClans(`${matchText} ${compText}`);
        const startWib = formatTimeWib(rows[r]?.[0] || '');
        const endWib = formatTimeWib(rows[rEnd]?.[1] || '');
        const timeRange = startWib && endWib ? `${startWib} – ${endWib} WIB` : '-';
        const hasMatchInfo = matchText.length > 0;
        const resolvedCategory = resolveScheduleCategory(
          compText,
          venueHeader,
          columnFallbackCategory
        );

        items.push({
          id: `sch-${dateIndex + 1}-${c}-${r}`,
          date: dateLabel,
          time: timeRange,
          category: resolvedCategory,
          competitionName: compText || '-',
          clans: detectedClans,
          venue: venueHeader,
          statusOrScore: hasMatchInfo ? matchText : '-',
          statusType: hasMatchInfo ? detectStatusType(matchText) : null,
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

/**
 * Mem-parsing HTML `htmlview/sheet` dari Google Sheets (mendukung sel merge rowspan/colspan secara akurat).
 * Semua kegiatan yang sudah tertulis di spreadsheet langsung ditampilkan meski klan/status masih kosong (-).
 */
export function parseScheduleSheetHtml(
  htmlText: string,
  dateLabel: string,
  dateIndex: number
): ScheduleItem[] {
  const grid = parseHtmlTableToGrid(htmlText);
  return parseScheduleGrid(grid, dateLabel, dateIndex);
}

/**
 * Mem-parsing CSV dari Google Sheets untuk satu tab tanggal sebagai fallback.
 */
export function parseScheduleSheetCsv(
  csvText: string,
  dateLabel: string,
  dateIndex: number
): ScheduleItem[] {
  const rows = parseCsvRows(csvText);
  return parseScheduleGrid(rows, dateLabel, dateIndex);
}
