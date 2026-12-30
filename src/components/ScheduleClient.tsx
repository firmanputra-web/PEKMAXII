'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { CLANS_DATA, Clan } from '@/data/clans';
import { MainCategory } from '@/data/competitions';
import {
  SCHEDULE_DATA,
  ScheduleItem,
  ScheduleStatus,
} from '@/data/schedule';
import LiveSpreadsheetViewer from './LiveSpreadsheetViewer';

const SHOW_SPREADSHEET_PREVIEW = false;

const CATEGORY_LABELS: Record<'semua' | MainCategory, string> = {
  semua: 'Semua Cabang',
  akademik: 'Akademik',
  olahraga: 'Olahraga',
  seni: 'Seni',
};

interface CompetitionOption {
  id: string;
  label: string;
  keywords: string[];
}

const COMPETITION_GROUPS: {
  category: MainCategory;
  label: string;
  items: CompetitionOption[];
}[] = [
  {
    category: 'akademik',
    label: 'Akademik',
    items: [
      { id: 'vov', label: 'Voice of Vision (VoV)', keywords: ['vov', 'voice of vision'] },
      { id: 'ignite', label: 'IGNITE', keywords: ['ignite', 'innovation'] },
      { id: 'beyond-horizon', label: 'Beyond Horizon', keywords: ['beyond horizon'] },
      { id: 'brainwave', label: 'Brainwave', keywords: ['brainwave'] },
    ],
  },
  {
    category: 'olahraga',
    label: 'Olahraga',
    items: [
      { id: 'badminton', label: 'Badminton', keywords: ['badminton'] },
      { id: 'basket', label: 'Basket', keywords: ['basket'] },
      { id: 'voli', label: 'Voli', keywords: ['voli'] },
      { id: 'futsal', label: 'Futsal', keywords: ['futsal'] },
      { id: 'minsoc', label: 'Minsoc', keywords: ['minsoc', 'mini soccer'] },
      { id: 'tenis-meja', label: 'Tenis Meja', keywords: ['tenis meja'] },
      { id: 'tenis-lapangan', label: 'Tenis Lapangan', keywords: ['tenis lapangan', 'tennis'] },
      { id: 'mlbb', label: 'Mobile Legends (MLBB)', keywords: ['mlbb', 'mobile legends'] },
      { id: 'fifa', label: 'FIFA', keywords: ['fifa'] },
      { id: 'catur', label: 'Catur', keywords: ['catur'] },
      { id: 'local-pentathlon', label: 'Local Pentathlon', keywords: ['pentathlon', 'petathlon', 'pentatlon'] },
      { id: 'atletik', label: 'Atletik', keywords: ['atletik'] },
    ],
  },
  {
    category: 'seni',
    label: 'Seni',
    items: [
      { id: 'soundwave-jam', label: 'Soundwave Jam', keywords: ['soundwave'] },
      { id: 'vocalitera-fiesta', label: 'Vocalitera Fiesta', keywords: ['vocalitera'] },
      { id: 'music-cover', label: 'Music Cover', keywords: ['music cover'] },
      { id: 'fusion-dance', label: 'Fusion Dance', keywords: ['fusion dance'] },
      { id: 'flashmob', label: 'Flashmob', keywords: ['flashmob'] },
      { id: 'kabaret', label: 'Kabaret', keywords: ['kabaret'] },
      { id: 'short-movie', label: 'Short Movie', keywords: ['short movie'] },
      { id: 'ior', label: 'Insignia of The Realm (IOR)', keywords: ['insignia', 'ior'] },
      { id: 'pic-pop-post', label: 'Pic, Pop, and Post', keywords: ['pic, pop', 'pic pop'] },
    ],
  },
];

const COMPETITION_OPTION_MAP = new Map<
  string,
  { category: MainCategory; option: CompetitionOption }
>(
  COMPETITION_GROUPS.flatMap((group) =>
    group.items.map((option) => [`comp:${option.id}`, { category: group.category, option }] as const)
  )
);

function getStatusBadgeStyle(status: ScheduleStatus): string {
  if (status === 'Berlangsung') {
    return 'border-[#C3A372] bg-[#C3A372]/15 text-[#C3A372]';
  }
  if (status === 'Selesai') {
    return 'border-[#83965B]/60 bg-[#364025]/40 text-[#E7ECF3]';
  }
  return 'border-[#444D56] bg-[#131B2E] text-[#9AA7B7]';
}

export default function ScheduleClient() {
  const [scheduleItems, setScheduleItems] = useState<ScheduleItem[]>(SCHEDULE_DATA);
  const [selectedDate, setSelectedDate] = useState<string>('semua');
  const [selectedCompetitionFilter, setSelectedCompetitionFilter] = useState<string>('semua');
  const [isCompetitionDropdownOpen, setIsCompetitionDropdownOpen] = useState<boolean>(false);
  const [selectedClan, setSelectedClan] = useState<'semua' | Clan['id']>('semua');
  const competitionDropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (
        competitionDropdownRef.current &&
        !competitionDropdownRef.current.contains(event.target as Node)
      ) {
        setIsCompetitionDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsCompetitionDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // Sinkronisasi otomatis jadwal terbaru dari Google Sheets (live polling)
  useEffect(() => {
    let cancelled = false;
    const syncSchedule = async () => {
      if (document.hidden) return;
      try {
        const res = await fetch('/api/schedule', { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as { items?: ScheduleItem[] };
        if (!cancelled && Array.isArray(data.items) && data.items.length > 0) {
          setScheduleItems(data.items);
        }
      } catch {
        // Tetap tampilkan jadwal fallback jika gagal terhubung
      }
    };
    void syncSchedule();

    const intervalId = window.setInterval(() => {
      void syncSchedule();
    }, 5000);

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        void syncSchedule();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const uniqueDates = useMemo(() => {
    return Array.from(new Set(scheduleItems.map((item) => item.date)));
  }, [scheduleItems]);

  const clanMap = useMemo(() => {
    return new Map(CLANS_DATA.map((c) => [c.id, c]));
  }, []);

  const selectedCompetitionLabel = useMemo(() => {
    if (selectedCompetitionFilter === 'semua') return 'Semua Cabang';
    if (selectedCompetitionFilter.startsWith('cat:')) {
      const cat = selectedCompetitionFilter.slice(4) as MainCategory;
      return CATEGORY_LABELS[cat] ?? 'Semua Cabang';
    }
    return COMPETITION_OPTION_MAP.get(selectedCompetitionFilter)?.option.label ?? 'Semua Cabang';
  }, [selectedCompetitionFilter]);

  const filteredSchedule = useMemo(() => {
    return scheduleItems.filter((item) => {
      if (selectedDate !== 'semua' && item.date !== selectedDate) return false;
      if (selectedCompetitionFilter.startsWith('cat:')) {
        const targetCat = selectedCompetitionFilter.slice(4) as MainCategory;
        if (item.category !== targetCat) return false;
      } else if (selectedCompetitionFilter.startsWith('comp:')) {
        const entry = COMPETITION_OPTION_MAP.get(selectedCompetitionFilter);
        if (entry) {
          if (item.category !== entry.category) return false;
          const compLower = item.competitionName.toLowerCase();
          if (!entry.option.keywords.some((kw) => compLower.includes(kw))) return false;
        }
      }
      if (selectedClan !== 'semua' && !item.clans.includes(selectedClan)) return false;
      return true;
    });
  }, [scheduleItems, selectedDate, selectedCompetitionFilter, selectedClan]);

  const handleResetFilters = () => {
    setSelectedDate('semua');
    setSelectedCompetitionFilter('semua');
    setIsCompetitionDropdownOpen(false);
    setSelectedClan('semua');
  };

  return (
    <section
      aria-labelledby="heading-jadwal"
      className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Header Halaman */}
      <header className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
        <span className="text-[15px] uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
          Agenda &amp; Hasil Pertandingan
        </span>
        <h1
          id="heading-jadwal"
          className="font-display text-[39px] sm:text-[51px] text-[#E7ECF3] font-bold tracking-wide"
          style={{
            textShadow: '0 0 4px rgba(246, 224, 166, 0.75), 0 0 12px rgba(195, 163, 114, 0.5)',
          }}
        >
          Jadwal Pertandingan
        </h1>
        <p className="text-base sm:text-lg text-[#9AA7B7] font-body max-w-2xl mx-auto mt-3">
          Pantau jadwal laga, lokasi venue, serta pembaruan status dan skor pertandingan dari seluruh cabang PEKMA XII.
        </p>
      </header>

      {/* Tampilan Spreadsheet Murni Read-Only (disembunyikan secara visual, koneksi tetap aktif di belakang layar) */}
      {SHOW_SPREADSHEET_PREVIEW && <LiveSpreadsheetViewer />}

      {/* Panel Filter */}
      <div className="rounded-lg bg-[#C3A372] border-4 border-[#856429] p-4 sm:p-6 mb-8 shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Filter Tanggal */}
          <div>
            <label
              htmlFor="filter-tanggal"
              className="block text-xs font-display uppercase tracking-widest text-[#131B2E] font-semibold mb-2"
            >
              Tanggal
            </label>
            <select
              id="filter-tanggal"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2.5 rounded-sm border border-[#444D56] bg-[#131B2E] text-[#E7ECF3] font-body text-base focus:outline-none focus:border-[#C3A372]"
            >
              <option value="semua">Semua Tanggal</option>
              {uniqueDates.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* Filter Cabang Lomba */}
          <div ref={competitionDropdownRef} className="relative">
            <label
              id="filter-cabang-label"
              htmlFor="filter-cabang"
              className="block text-xs font-display uppercase tracking-widest text-[#131B2E] font-semibold mb-2"
            >
              Cabang Lomba
            </label>
            <button
              id="filter-cabang"
              type="button"
              aria-haspopup="listbox"
              aria-expanded={isCompetitionDropdownOpen}
              aria-labelledby="filter-cabang-label filter-cabang"
              onClick={() => setIsCompetitionDropdownOpen((prev) => !prev)}
              className="w-full px-3 py-2.5 rounded-sm border border-[#444D56] bg-[#131B2E] text-[#E7ECF3] font-body text-base focus:outline-none focus:border-[#C3A372] flex items-center justify-between gap-2 cursor-pointer text-left"
            >
              <span className="truncate">{selectedCompetitionLabel}</span>
              <svg
                className={`w-4 h-4 shrink-0 text-[#E7ECF3] transition-transform duration-150 ${
                  isCompetitionDropdownOpen ? 'rotate-180' : ''
                }`}
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {isCompetitionDropdownOpen && (
              <div
                role="listbox"
                aria-labelledby="filter-cabang-label"
                className="absolute left-0 right-0 mt-1.5 z-50 rounded-md border border-[#444D56] bg-[#1E242D] shadow-2xl overflow-y-auto max-h-[380px]"
              >
                {/* Opsi Semua Cabang */}
                <button
                  type="button"
                  role="option"
                  aria-selected={selectedCompetitionFilter === 'semua'}
                  onClick={() => {
                    setSelectedCompetitionFilter('semua');
                    setIsCompetitionDropdownOpen(false);
                  }}
                  className="w-full px-4 py-3 text-left font-body text-sm sm:text-base text-[#E7ECF3] bg-[#1E242D] hover:bg-[#28303D] border-b border-white/10 flex items-center justify-between gap-3 cursor-pointer"
                >
                  <span>Semua Cabang</span>
                  <span
                    className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                      selectedCompetitionFilter === 'semua'
                        ? 'border-[#C3A372]'
                        : 'border-[#9AA7B7]'
                    }`}
                  >
                    {selectedCompetitionFilter === 'semua' && (
                      <span className="w-2 h-2 rounded-full bg-[#C3A372]" />
                    )}
                  </span>
                </button>

                {COMPETITION_GROUPS.map((group) => {
                  const groupValue = `cat:${group.category}`;
                  const isGroupSelected = selectedCompetitionFilter === groupValue;
                  return (
                    <div key={group.category}>
                      {/* Baris Nama Cabang Lomba (Latar Crem, Rata Kiri) */}
                      <button
                        type="button"
                        role="option"
                        aria-selected={isGroupSelected}
                        onClick={() => {
                          setSelectedCompetitionFilter(groupValue);
                          setIsCompetitionDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2.5 text-left font-display text-sm sm:text-base font-bold text-[#131B2E] bg-[#C3A372] hover:bg-[#b59360] border-b border-[#856429]/40 flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <span>{group.label}</span>
                        <span
                          className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                            isGroupSelected ? 'border-[#131B2E]' : 'border-[#131B2E]/65'
                          }`}
                        >
                          {isGroupSelected && (
                            <span className="w-2 h-2 rounded-full bg-[#131B2E]" />
                          )}
                        </span>
                      </button>

                      {/* Daftar Mata Lomba (Menjorok ke Kanan, Tombol Radio di Kanan) */}
                      {group.items.map((opt) => {
                        const optValue = `comp:${opt.id}`;
                        const isOptSelected = selectedCompetitionFilter === optValue;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            role="option"
                            aria-selected={isOptSelected}
                            onClick={() => {
                              setSelectedCompetitionFilter(optValue);
                              setIsCompetitionDropdownOpen(false);
                            }}
                            className="w-full pl-8 pr-4 py-3 text-left font-body text-sm sm:text-base text-[#E7ECF3] bg-[#1E242D] hover:bg-[#28303D] border-b border-white/10 flex items-center justify-between gap-3 cursor-pointer"
                          >
                            <span>{opt.label}</span>
                            <span
                              className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                                isOptSelected ? 'border-[#C3A372]' : 'border-[#9AA7B7]'
                              }`}
                            >
                              {isOptSelected && (
                                <span className="w-2 h-2 rounded-full bg-[#C3A372]" />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Filter Klan */}
          <div>
            <label
              htmlFor="filter-klan"
              className="block text-xs font-display uppercase tracking-widest text-[#131B2E] font-semibold mb-2"
            >
              Klan yang Bertanding
            </label>
            <select
              id="filter-klan"
              value={selectedClan}
              onChange={(e) => setSelectedClan(e.target.value as 'semua' | Clan['id'])}
              className="w-full px-3 py-2.5 rounded-sm border border-[#444D56] bg-[#131B2E] text-[#E7ECF3] font-body text-base focus:outline-none focus:border-[#C3A372]"
            >
              <option value="semua">Semua Klan</option>
              {CLANS_DATA.map((clan) => (
                <option key={clan.id} value={clan.id}>
                  {clan.name} ({clan.prodiCode})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Hasil Filter */}
      {filteredSchedule.length === 0 ? (
        <div className="academic-frame rounded-sm p-8 sm:p-12 text-center">
          {SCHEDULE_DATA.length === 0 ? (
            <>
              <p className="text-base sm:text-lg font-body text-[#9AA7B7] mb-2">
                Tidak ada jadwal pertandingan
              </p>
              <p
                className="inline-block font-display text-2xl sm:text-3xl font-bold tracking-widest text-[#C3A372] animate-coming-soon-pulse"
                style={{
                  textShadow: '0 0 2px rgba(246, 224, 166, 0.45), 0 0 6px rgba(195, 163, 114, 0.25)',
                }}
              >
                COMING SOON
              </p>
            </>
          ) : (
            <>
              <p className="text-lg font-body text-[#9AA7B7] mb-4">
                Tidak ada jadwal pertandingan yang sesuai dengan filter yang dipilih.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-5 py-2 rounded-sm border border-[#C3A372] text-[#C3A372] hover:bg-[#C3A372] hover:text-[#131B2E] transition-colors font-display text-xs uppercase tracking-widest cursor-pointer"
              >
                Reset Filter
              </button>
            </>
          )}
        </div>
      ) : (
        <>
          {/* Tampilan Kartu Responsif (Mobile & Tablet) */}
          <div className="grid grid-cols-1 gap-4 lg:hidden">
            {filteredSchedule.map((item) => (
              <article
                key={item.id}
                className="academic-frame rounded-sm p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-display uppercase tracking-widest px-2.5 py-0.5 rounded-sm border border-[#C3A372]/40 bg-[#131B2E] text-[#C3A372]">
                    {item.category ? CATEGORY_LABELS[item.category] : '-'}
                  </span>
                  {item.statusType ? (
                    <span
                      className={`text-xs font-display uppercase tracking-wider px-2.5 py-0.5 rounded-sm border ${getStatusBadgeStyle(
                        item.statusType
                      )}`}
                    >
                      {item.statusType}
                    </span>
                  ) : (
                    <span className="text-xs font-display text-[#9AA7B7]">-</span>
                  )}
                </div>

                <h2 className="font-display text-lg text-[#E7ECF3] font-bold tracking-wide">
                  {item.competitionName}
                </h2>

                <div className="text-base font-body text-[#9AA7B7] space-y-1">
                  <p>
                    <span className="text-[#C3A372]">Tanggal &amp; Waktu:</span> {item.date} • {item.time}
                  </p>
                  <p>
                    <span className="text-[#C3A372]">Venue:</span> {item.venue}
                  </p>
                </div>

                {/* Badge Klan */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {item.clans.length > 0 ? (
                    item.clans.map((clanId) => {
                      const clan = clanMap.get(clanId);
                      if (!clan) return null;
                      return (
                        <span
                          key={clan.id}
                          className="inline-flex items-center gap-1.5 text-xs font-display uppercase tracking-wider px-2.5 py-1 rounded-sm border"
                          style={{
                            backgroundColor: `${clan.primaryColor}40`,
                            borderColor: clan.secondaryColor,
                            color: '#E7ECF3',
                          }}
                        >
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: clan.secondaryColor }}
                          />
                          {clan.name}
                        </span>
                      );
                    })
                  ) : (
                    <span className="text-sm font-body text-[#9AA7B7]">-</span>
                  )}
                </div>

                <div className="pt-3 border-t border-[#444D56]/50 text-base font-body text-[#E7ECF3]">
                  <span className="text-xs font-display uppercase tracking-widest text-[#9AA7B7] block mb-0.5">
                    Status / Skor
                  </span>
                  {item.statusOrScore}
                </div>
              </article>
            ))}
          </div>

          {/* Tampilan Tabel Klasik (Desktop) */}
          <div className="hidden lg:block academic-frame rounded-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#444D56] bg-[#131B2E]/90 font-display text-xs uppercase tracking-widest text-[#C3A372]">
                    <th className="py-4 px-5">Tanggal &amp; Waktu</th>
                    <th className="py-4 px-4">Cabang</th>
                    <th className="py-4 px-4">Mata Lomba</th>
                    <th className="py-4 px-4">Klan Bertanding</th>
                    <th className="py-4 px-4">Venue</th>
                    <th className="py-4 px-5">Status / Skor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#444D56]/50 font-body text-base">
                  {filteredSchedule.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-[#1B243B]/60 transition-colors"
                    >
                      <td className="py-4 px-5 whitespace-nowrap">
                        <span className="block text-[#E7ECF3] font-semibold">{item.date}</span>
                        <span className="block text-base text-[#9AA7B7]">{item.time}</span>
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        {item.category ? (
                          <span className="text-xs font-display uppercase tracking-widest px-2.5 py-1 rounded-sm border border-[#C3A372]/40 bg-[#131B2E] text-[#C3A372]">
                            {CATEGORY_LABELS[item.category]}
                          </span>
                        ) : (
                          <span className="text-base text-[#9AA7B7]">-</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-[#E7ECF3] font-semibold">
                        {item.competitionName}
                      </td>
                      <td className="py-4 px-4">
                        {item.clans.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {item.clans.map((clanId) => {
                              const clan = clanMap.get(clanId);
                              if (!clan) return null;
                              return (
                                <span
                                  key={clan.id}
                                  className="inline-flex items-center gap-1.5 text-xs font-display uppercase tracking-wider px-2.5 py-0.5 rounded-sm border"
                                  style={{
                                    backgroundColor: `${clan.primaryColor}40`,
                                    borderColor: clan.secondaryColor,
                                    color: '#E7ECF3',
                                  }}
                                >
                                  <span
                                    className="w-2 h-2 rounded-full"
                                    style={{ backgroundColor: clan.secondaryColor }}
                                  />
                                  {clan.name}
                                </span>
                              );
                            })}
                          </div>
                        ) : (
                          <span className="text-base text-[#9AA7B7]">-</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-[#9AA7B7]">{item.venue}</td>
                      <td className="py-4 px-5">
                        {item.statusType && (
                          <span
                            className={`inline-block text-[11px] font-display uppercase tracking-wider px-2 py-0.5 rounded-sm border mb-1 ${getStatusBadgeStyle(
                              item.statusType
                            )}`}
                          >
                            {item.statusType}
                          </span>
                        )}
                        <span className="block text-base text-[#E7ECF3]">
                          {item.statusOrScore}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
