export type SupporterCategory = 'Opening' | 'Akademik' | 'Olahraga' | 'Seni' | 'Closing';

export interface ClanMetrics {
  solarix: number;
  patronix: number;
  vyridian: number;
  levastra: number;
}

export interface DailySupporterRow {
  date: string;
  counts: ClanMetrics;
}

export interface CompetitionSupporterSummary {
  id: string;
  no: string;
  category: SupporterCategory;
  competitionName: string;
  dailyRecords: DailySupporterRow[];
  totals: ClanMetrics;
  sessions: ClanMetrics;
  averages: ClanMetrics;
  percentages: ClanMetrics;
}

/**
 * Konfigurasi URL CSV Google Sheets yang dipublikasikan (File -> Share -> Publish to web -> CSV).
 * Isi melalui environment variable NEXT_PUBLIC_GOOGLE_SHEETS_CSV_URL atau ganti string kosong di bawah.
 */
export const GOOGLE_SHEETS_CSV_URL: string =
  process.env.NEXT_PUBLIC_GOOGLE_SHEETS_CSV_URL || '';

/**
 * Mock data CSV lokal sebagai fallback agar portal langsung dapat dipreview
 * sebelum URL Google Sheets resmi ditautkan.
 */
export const MOCK_SUPPORTER_CSV = `No,Kategori,Cabang Lomba,Tanggal,Solarix,Patronix,Vyridian,Levastra
1,Opening,Opening Ceremony PEKMA XII,12 Desember 2026,210,195,188,204
1,Opening,Opening Ceremony PEKMA XII,Total,210,195,188,204
1,Opening,Opening Ceremony PEKMA XII,Jumlah Sesi,1,1,1,1
1,Opening,Opening Ceremony PEKMA XII,Rata-Rata,210,195,188,204
1,Opening,Opening Ceremony PEKMA XII,Persentase Suporter,26.3%,24.5%,23.6%,25.6%
2,Akademik,Voice of Vision (VoV),12 Desember 2026,64,58,52,61
2,Akademik,Voice of Vision (VoV),13 Desember 2026,72,66,60,68
2,Akademik,Voice of Vision (VoV),Total,136,124,112,129
2,Akademik,Voice of Vision (VoV),Jumlah Sesi,2,2,2,2
2,Akademik,Voice of Vision (VoV),Rata-Rata,68,62,56,64.5
2,Akademik,Voice of Vision (VoV),Persentase Suporter,27.1%,24.8%,22.4%,25.7%
3,Olahraga,Futsal,13 Desember 2026,145,138,129,142
3,Olahraga,Futsal,15 Desember 2026,162,155,148,158
3,Olahraga,Futsal,Total,307,293,277,300
3,Olahraga,Futsal,Jumlah Sesi,2,2,2,2
3,Olahraga,Futsal,Rata-Rata,153.5,146.5,138.5,150
3,Olahraga,Futsal,Persentase Suporter,26.1%,24.9%,23.5%,25.5%
4,Olahraga,Basket,14 Desember 2026,118,132,110,125
4,Olahraga,Basket,Total,118,132,110,125
4,Olahraga,Basket,Jumlah Sesi,1,1,1,1
4,Olahraga,Basket,Rata-Rata,118,132,110,125
4,Olahraga,Basket,Persentase Suporter,24.3%,27.2%,22.7%,25.8%
5,Seni,Vocalitera Fiesta,16 Desember 2026,98,104,112,96
5,Seni,Vocalitera Fiesta,Total,98,104,112,96
5,Seni,Vocalitera Fiesta,Jumlah Sesi,1,1,1,1
5,Seni,Vocalitera Fiesta,Rata-Rata,98,104,112,96
5,Seni,Vocalitera Fiesta,Persentase Suporter,23.9%,25.4%,27.3%,23.4%
6,Closing,Closing Ceremony & Awarding,19 Desember 2026,230,225,218,227
6,Closing,Closing Ceremony & Awarding,Total,230,225,218,227
6,Closing,Closing Ceremony & Awarding,Jumlah Sesi,1,1,1,1
6,Closing,Closing Ceremony & Awarding,Rata-Rata,230,225,218,227
6,Closing,Closing Ceremony & Awarding,Persentase Suporter,25.6%,25.0%,24.2%,25.2%`;

const EMPTY_METRICS: ClanMetrics = {
  solarix: 0,
  patronix: 0,
  vyridian: 0,
  levastra: 0,
};

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

function parseNumericValue(raw: string | undefined): number {
  if (!raw) return 0;
  let cleaned = raw.replace(/%/g, '').replace(/\s+/g, '');
  // Tangani format angka ribuan Indonesia (misal 1.200) atau desimal koma (26,3)
  if (/^\d{1,3}(\.\d{3})+$/.test(cleaned)) {
    cleaned = cleaned.replace(/\./g, '');
  } else {
    cleaned = cleaned.replace(/,/g, '.');
  }
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

function normalizeCategory(raw: string): SupporterCategory {
  const lower = raw.trim().toLowerCase();
  if (lower.includes('opening')) return 'Opening';
  if (lower.includes('closing')) return 'Closing';
  if (lower.includes('akademik')) return 'Akademik';
  if (lower.includes('seni')) return 'Seni';
  return 'Olahraga';
}

/**
 * Mem-parsing string CSV Google Sheets menjadi daftar ringkasan per mata lomba,
 * lengkap dengan rincian harian serta baris ringkasan (Total, Jumlah Sesi, Rata-Rata, Persentase Suporter).
 */
export function parseSupporterCsv(csvText: string): CompetitionSupporterSummary[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  if (lines.length < 2) return [];

  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
  const idxNo = headers.findIndex((h) => h === 'no');
  const idxKat = headers.findIndex((h) => h.includes('kategori'));
  const idxLomba = headers.findIndex((h) => h.includes('cabang') || h.includes('lomba'));
  const idxTanggal = headers.findIndex((h) => h.includes('tanggal'));
  const idxSolarix = headers.findIndex((h) => h.includes('solarix'));
  const idxPatronix = headers.findIndex((h) => h.includes('patronix'));
  const idxVyridian = headers.findIndex((h) => h.includes('vyridian'));
  const idxLevastra = headers.findIndex((h) => h.includes('levastra'));

  const groups = new Map<string, CompetitionSupporterSummary>();
  let lastNo = '';
  let lastCategory: SupporterCategory = 'Akademik';
  let lastCompetition = '';

  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    if (cols.length < 5) continue;

    const noVal = idxNo >= 0 ? cols[idxNo] : '';
    const katVal = idxKat >= 0 ? cols[idxKat] : '';
    const lombaVal = idxLomba >= 0 ? cols[idxLomba] : '';
    const tanggalVal = (idxTanggal >= 0 ? cols[idxTanggal] : '').trim();

    if (noVal) lastNo = noVal;
    if (katVal) lastCategory = normalizeCategory(katVal);
    if (lombaVal) lastCompetition = lombaVal;

    if (!lastCompetition || !tanggalVal) continue;

    const groupKey = `${lastCategory}::${lastCompetition}`;
    if (!groups.has(groupKey)) {
      groups.set(groupKey, {
        id: groupKey.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        no: lastNo || String(groups.size + 1),
        category: lastCategory,
        competitionName: lastCompetition,
        dailyRecords: [],
        totals: { ...EMPTY_METRICS },
        sessions: { ...EMPTY_METRICS },
        averages: { ...EMPTY_METRICS },
        percentages: { ...EMPTY_METRICS },
      });
    }

    const entry = groups.get(groupKey)!;
    const metrics: ClanMetrics = {
      solarix: parseNumericValue(idxSolarix >= 0 ? cols[idxSolarix] : undefined),
      patronix: parseNumericValue(idxPatronix >= 0 ? cols[idxPatronix] : undefined),
      vyridian: parseNumericValue(idxVyridian >= 0 ? cols[idxVyridian] : undefined),
      levastra: parseNumericValue(idxLevastra >= 0 ? cols[idxLevastra] : undefined),
    };

    const rowLabel = tanggalVal.toLowerCase();
    if (rowLabel === 'total') {
      entry.totals = metrics;
    } else if (rowLabel === 'jumlah sesi' || rowLabel === 'sesi') {
      entry.sessions = metrics;
    } else if (rowLabel === 'rata-rata' || rowLabel === 'rata rata') {
      entry.averages = metrics;
    } else if (rowLabel.includes('persentase')) {
      entry.percentages = metrics;
    } else {
      entry.dailyRecords.push({
        date: tanggalVal,
        counts: metrics,
      });
    }
  }

  return Array.from(groups.values());
}
