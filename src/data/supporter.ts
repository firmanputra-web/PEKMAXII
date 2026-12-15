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

const DEFAULT_COMPETITIONS: { category: SupporterCategory; name: string }[] = [
  // Opening
  { category: 'Opening', name: 'Opening Ceremony PEKMA XII' },

  // Akademik (4)
  { category: 'Akademik', name: 'Voice of Vision (VoV)' },
  {
    category: 'Akademik',
    name: 'Innovation & Growth in New Ideas, Technology & Entrepreneurship (IGNITE)',
  },
  { category: 'Akademik', name: 'Beyond Horizon' },
  { category: 'Akademik', name: 'Brainwave' },

  // Olahraga (12)
  { category: 'Olahraga', name: 'Mini Soccer' },
  { category: 'Olahraga', name: 'Futsal' },
  { category: 'Olahraga', name: 'Basket' },
  { category: 'Olahraga', name: 'Voli' },
  { category: 'Olahraga', name: 'Esport-FIFA' },
  { category: 'Olahraga', name: 'Esport-Mobile Legends' },
  { category: 'Olahraga', name: 'Local Pentathlon' },
  { category: 'Olahraga', name: 'Catur' },
  { category: 'Olahraga', name: 'Badminton' },
  { category: 'Olahraga', name: 'Tenis Lapangan' },
  { category: 'Olahraga', name: 'Tenis Meja' },
  { category: 'Olahraga', name: 'Atletik' },

  // Seni (9)
  { category: 'Seni', name: 'Soundwave Jam' },
  { category: 'Seni', name: 'Vocalitera Fiesta' },
  { category: 'Seni', name: 'Music Cover' },
  { category: 'Seni', name: 'Fusion Dance' },
  { category: 'Seni', name: 'Flashmob' },
  { category: 'Seni', name: 'Kabaret' },
  { category: 'Seni', name: 'Short Movie' },
  { category: 'Seni', name: 'Insignia of The Realm (IOR)' },
  { category: 'Seni', name: 'Pic, Pop, and Post' },

  // Closing
  { category: 'Closing', name: 'Closing Ceremony & Awarding' },
];

/**
 * Mock data CSV lokal sebagai fallback agar portal langsung dapat dipreview
 * sebelum URL Google Sheets resmi ditautkan.
 */
export const MOCK_SUPPORTER_CSV = [
  'No,Kategori,Cabang Lomba,Tanggal,Solarix,Patronix,Vyridian,Levastra',
  ...DEFAULT_COMPETITIONS.flatMap((item, idx) => {
    const no = idx + 1;
    const safeName = item.name.includes(',') ? `"${item.name}"` : item.name;
    return [
      `${no},${item.category},${safeName},Belum ada kegiatan,0,0,0,0`,
      `${no},${item.category},${safeName},Total,0,0,0,0`,
      `${no},${item.category},${safeName},Jumlah Sesi,0,0,0,0`,
      `${no},${item.category},${safeName},Rata-Rata,0,0,0,0`,
      `${no},${item.category},${safeName},Persentase Suporter,0%,0%,0%,0%`,
    ];
  }),
].join('\n');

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
