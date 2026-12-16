'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CLANS_DATA, Clan } from '@/data/clans';
import {
  CompetitionSupporterSummary,
  GOOGLE_SHEETS_CSV_URL,
  MOCK_SUPPORTER_CSV,
  SupporterCategory,
  parseSupporterCsv,
} from '@/data/supporter';

const CATEGORIES: ('Semua' | SupporterCategory)[] = [
  'Semua',
  'Opening',
  'Akademik',
  'Olahraga',
  'Seni',
  'Closing',
];

function formatNumber(val: number, isPlaceholder: boolean): string {
  if (isPlaceholder) return '-';
  return Number.isInteger(val) ? String(val) : val.toFixed(1);
}

export default function BestSupporterClient() {
  const [summaries, setSummaries] = useState<CompetitionSupporterSummary[]>(() =>
    parseSupporterCsv(MOCK_SUPPORTER_CSV)
  );
  const [dataSource, setDataSource] = useState<'mock' | 'sheets'>('mock');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<'Semua' | SupporterCategory>('Semua');
  const [selectedCompId, setSelectedCompId] = useState<string>('');
  const [activeMainTab, setActiveMainTab] = useState<'supporter' | 'klan' | null>(null);
  const [animFactor, setAnimFactor] = useState<number>(0);

  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillRect, setPillRect] = useState<{ x: number; y: number; w: number; h: number } | null>(
    null
  );

  const fetchSheetsData = useCallback(async () => {
    if (!GOOGLE_SHEETS_CSV_URL) {
      setSummaries(parseSupporterCsv(MOCK_SUPPORTER_CSV));
      setDataSource('mock');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch(GOOGLE_SHEETS_CSV_URL, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const csvText = await response.text();
      const parsed = parseSupporterCsv(csvText);
      if (parsed.length === 0) {
        throw new Error('Data CSV kosong atau format kolom tidak sesuai.');
      }
      setSummaries(parsed);
      setDataSource('sheets');
    } catch {
      setErrorMsg(
        'Gagal memuat data langsung dari Google Sheets. Menampilkan data simulasi lokal sementara.'
      );
      setSummaries(parseSupporterCsv(MOCK_SUPPORTER_CSV));
      setDataSource('mock');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!GOOGLE_SHEETS_CSV_URL) return;
    let cancelled = false;

    const loadInitial = async () => {
      try {
        const response = await fetch(GOOGLE_SHEETS_CSV_URL, { cache: 'no-store' });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const csvText = await response.text();
        const parsed = parseSupporterCsv(csvText);
        if (parsed.length === 0) {
          throw new Error('Data CSV kosong atau format kolom tidak sesuai.');
        }
        if (!cancelled) {
          setSummaries(parsed);
          setDataSource('sheets');
          setErrorMsg(null);
        }
      } catch {
        if (!cancelled) {
          setErrorMsg(
            'Gagal memuat data langsung dari Google Sheets. Menampilkan data pratinjau lokal.'
          );
          setSummaries(parseSupporterCsv(MOCK_SUPPORTER_CSV));
          setDataSource('mock');
        }
      }
    };

    void loadInitial();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredCompetitions = useMemo(() => {
    if (selectedCategory === 'Semua') return summaries;
    return summaries.filter((item) => item.category === selectedCategory);
  }, [summaries, selectedCategory]);

  // Pastikan selalu ada mata lomba yang terpilih saat kategori berubah
  const activeCompetition = useMemo(() => {
    const found = filteredCompetitions.find((c) => c.id === selectedCompId);
    return found || filteredCompetitions[0] || null;
  }, [filteredCompetitions, selectedCompId]);

  const activeCompKey = activeCompetition?.id ?? '';

  // Animasi count-up & progress bar scaleX setiap kali acara/data berubah
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const timer = setTimeout(() => setAnimFactor(1), 0);
      return () => clearTimeout(timer);
    }

    let rafId = 0;
    let startTime: number | null = null;
    const duration = 750;

    const resetTimer = setTimeout(() => setAnimFactor(0), 0);

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setAnimFactor(eased);
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      clearTimeout(resetTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, [activeCompKey, dataSource]);

  // Sliding pill indicator mengikuti tombol kategori aktif
  useEffect(() => {
    const updatePill = () => {
      const activeBtn = tabRefs.current[selectedCategory];
      if (!activeBtn) return;
      setPillRect({
        x: activeBtn.offsetLeft,
        y: activeBtn.offsetTop,
        w: activeBtn.offsetWidth,
        h: activeBtn.offsetHeight,
      });
    };

    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [selectedCategory, activeMainTab]);

  const getClanValue = (
    metrics: { solarix: number; patronix: number; vyridian: number; levastra: number },
    clanId: Clan['id']
  ) => metrics[clanId];

  return (
    <section
      aria-labelledby="heading-best-supporter"
      className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Header Halaman */}
      <header className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
        <span className="text-[15px] uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
          Data Kehadiran Mahasiswa
        </span>
        <h1
          id="heading-best-supporter"
          className="font-display text-[39px] sm:text-[51px] text-[#E7ECF3] font-bold tracking-wide"
          style={{
            textShadow: '0 0 4px rgba(246, 224, 166, 0.75), 0 0 12px rgba(195, 163, 114, 0.5)',
          }}
        >
          Rekapitulasi Kehadiran
        </h1>
        <p className="text-base sm:text-lg text-[#9AA7B7] font-body max-w-2xl mx-auto mt-3">
          Rekapitulasi terbuka kehadiran seluruh anggota klan pada setiap mata lomba, termasuk Opening dan Closing Ceremony PEKMA XII
        </p>

        {/* 2 Kotak Tab Utama: Rekapitulasi Per Supporter | Rekapitulasi Per Klan */}
        <div
          role="tablist"
          aria-label="Jenis Rekapitulasi Kehadiran"
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-2xl mx-auto mt-7"
        >
          {(
            [
              { id: 'supporter', label: 'Rekapitulasi Per Supporter' },
              { id: 'klan', label: 'Rekapitulasi Per Klan' },
            ] as const
          ).map((tab) => {
            const isTabSelected = activeMainTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isTabSelected}
                onClick={() => setActiveMainTab(tab.id)}
                className={`px-4 py-3.5 sm:px-6 sm:py-4 rounded-sm border text-center transition-all cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#C3A372] ${
                  isTabSelected
                    ? 'border-[#C3A372] bg-[#1B243B] text-[#C3A372] shadow-[0_0_16px_rgba(195,163,114,0.2)]'
                    : 'border-[#444D56] bg-[#131B2E]/80 text-[#9AA7B7] hover:border-[#C3A372]/50 hover:text-[#E7ECF3]'
                }`}
              >
                <span className="block font-display text-sm sm:text-base font-bold tracking-wider">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Status Sumber Data (hanya muncul setelah tab Rekapitulasi Per Klan dipilih) */}
        {activeMainTab === 'klan' && (
          <div className="mt-6 mx-auto w-full max-w-[360px] sm:w-[390px] min-h-[88px] py-5 px-6 inline-flex flex-col items-center justify-center gap-2 rounded-sm border border-[#444D56] bg-[#1B243B]/80 animate-filter-enter">
            {dataSource === 'sheets' ? (
              <span className="flex items-center gap-2 text-[#E7ECF3] text-base font-body">
                <span className="w-2 h-2 rounded-full bg-[#83965B]" />
                Terhubung ke Google Sheets Resmi
              </span>
            ) : (
              <span className="relative inline-block animate-coming-soon-pulse">
                <span
                  className="font-display text-2xl sm:text-3xl font-bold tracking-widest text-[#C3A372]"
                  style={{
                    textShadow: '0 0 2px rgba(246, 224, 166, 0.45), 0 0 6px rgba(195, 163, 114, 0.25)',
                  }}
                >
                  COMING SOON
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 font-display text-2xl sm:text-3xl font-bold tracking-widest text-transparent bg-clip-text animate-text-shimmer pointer-events-none select-none"
                >
                  COMING SOON
                </span>
              </span>
            )}
            {GOOGLE_SHEETS_CSV_URL && (
              <button
                type="button"
                onClick={fetchSheetsData}
                disabled={isLoading}
                className="px-2.5 py-0.5 rounded-sm border border-[#C3A372]/60 text-[#C3A372] hover:bg-[#C3A372] hover:text-[#131B2E] transition-colors font-display text-[11px] uppercase tracking-wider disabled:opacity-50"
              >
                {isLoading ? 'Memuat...' : 'Muat Ulang'}
              </button>
            )}
          </div>
        )}

        {errorMsg && (
          <p role="alert" className="mt-3 text-sm font-body text-[#D5564C]">
            {errorMsg}
          </p>
        )}
      </header>

      {activeMainTab === 'supporter' && (
        <div key="tab-supporter" className="max-w-3xl mx-auto animate-filter-enter">
          <div className="academic-frame rounded-sm p-8 sm:p-12 text-center">
            <span className="text-xs font-display uppercase tracking-[0.2em] text-[#9AA7B7] block mb-2">
              Rekapitulasi Per Supporter
            </span>
            <p
              className="inline-block font-display text-2xl sm:text-3xl font-bold tracking-widest text-[#C3A372] animate-coming-soon-pulse"
              style={{
                textShadow: '0 0 2px rgba(246, 224, 166, 0.45), 0 0 6px rgba(195, 163, 114, 0.25)',
              }}
            >
              COMING SOON
            </p>
          </div>
        </div>
      )}

      {activeMainTab === 'klan' && (
        <div key="tab-klan" className="animate-filter-enter">
          {/* 1. Filter Kategori dengan Sliding Pill */}
      <div className="flex justify-center mb-6">
        <div
          role="group"
          aria-label="Filter Kategori Best Supporter"
          className="relative inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {pillRect && (
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 rounded-full bg-[#C3A372] pointer-events-none z-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{
                width: '100px',
                height: `${pillRect.h}px`,
                transformOrigin: 'left center',
                transform: `translate3d(${pillRect.x}px, ${pillRect.y}px, 0) scaleX(${
                  pillRect.w / 100
                })`,
              }}
            />
          )}
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                ref={(el) => {
                  tabRefs.current[cat] = el;
                }}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setSelectedCompId('');
                }}
                aria-pressed={isSelected}
                className={`relative z-10 px-4 py-1.5 rounded-full text-sm font-body border transition-colors focus:outline-none focus:ring-1 focus:ring-[#C3A372] cursor-pointer ${
                  isSelected
                    ? pillRect
                      ? 'border-[#C3A372] bg-transparent text-[#131B2E] font-semibold'
                      : 'border-[#C3A372] bg-[#C3A372] text-[#131B2E] font-semibold'
                    : 'border-[#444D56] bg-[#1B243B]/60 text-[#9AA7B7] hover:border-[#C3A372]/60 hover:text-[#E7ECF3]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pilihan Mata Lomba dalam Kategori */}
      {filteredCompetitions.length > 0 && (
        <div className="max-w-3xl mx-auto mb-10">
          <label
            htmlFor="select-lomba-supporter"
            className="block text-xs font-display uppercase tracking-widest text-[#C3A372] text-center mb-2"
          >
            Pilih Mata Lomba / Rangkaian Acara
          </label>
          <div className={`relative rounded-sm ${selectedCompId ? 'p-[3px]' : ''}`}>
            {selectedCompId && (
              <>
                {/* Pendaran Kilauan Cahaya Putih Halus */}
                <div
                  className="absolute -inset-[2px] rounded-[6px] overflow-hidden blur-[4px] opacity-80 pointer-events-none z-0"
                  aria-hidden="true"
                >
                  <div
                    className="absolute left-1/2 top-1/2 w-[240%] aspect-square animate-border-glint"
                    style={{
                      background:
                        'conic-gradient(from 0deg, transparent 0deg, transparent 275deg, rgba(255,255,255,0.3) 310deg, #ffffff 342deg, rgba(255,255,255,0.85) 354deg, transparent 360deg)',
                    }}
                  />
                </div>

                {/* Garis Tepi Biru Tua Gelap (#131B2E) + Kilauan Cahaya Putih Mengelilingi */}
                <div
                  className="absolute inset-0 rounded-sm overflow-hidden pointer-events-none z-[1]"
                  aria-hidden="true"
                >
                  <div className="absolute inset-0 bg-[#131B2E]" />
                  <div
                    className="absolute left-1/2 top-1/2 w-[240%] aspect-square animate-border-glint"
                    style={{
                      background:
                        'conic-gradient(from 0deg, transparent 0deg, transparent 275deg, rgba(255,255,255,0.3) 310deg, #ffffff 342deg, rgba(255,255,255,0.85) 354deg, transparent 360deg)',
                    }}
                  />
                </div>
              </>
            )}

            <select
              id="select-lomba-supporter"
              value={activeCompetition?.id || ''}
              onChange={(e) => setSelectedCompId(e.target.value)}
              className={`relative z-10 w-full px-4 py-3 font-body text-base sm:text-lg focus:outline-none transition-colors ${
                selectedCompId
                  ? 'rounded-[2px] bg-[#C3A372] text-[#131B2E] font-semibold'
                  : 'rounded-sm border border-[#444D56] bg-[#1B243B] text-[#E7ECF3] focus:border-[#C3A372]'
              }`}
            >
              {filteredCompetitions.map((comp) => (
                <option
                  key={comp.id}
                  value={comp.id}
                  className="bg-[#1B243B] text-[#E7ECF3]"
                >
                  [{comp.category}] {comp.competitionName}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Konten Utama Mata Lomba Terpilih */}
      {activeCompetition ? (
        <div className="space-y-8">
          {/* 2. Visualisasi Progress Bar Horizontal Persentase Suporter */}
          <article className="academic-frame rounded-sm p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[#444D56]/60 pb-4 mb-6">
              <div>
                <span className="text-xs font-display uppercase tracking-widest text-[#C3A372]">
                  {activeCompetition.category}
                </span>
                <h2 className="font-display text-xl sm:text-2xl text-[#E7ECF3] font-bold tracking-wide mt-0.5">
                  {activeCompetition.competitionName}
                </h2>
              </div>
              <span className="text-sm font-body text-[#9AA7B7]">
                Persentase kehadiran per Klan
              </span>
            </div>

            <div className="space-y-5">
              {CLANS_DATA.map((clan) => {
                const percentage = getClanValue(activeCompetition.percentages, clan.id);
                const clampedWidth = Math.max(0, Math.min(100, percentage));
                const animatedPct = percentage * animFactor;
                const scaleRatio = (clampedWidth * animFactor) / 100;

                return (
                  <div key={clan.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-base font-body">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-3 h-3 rounded-full border border-black/40"
                          style={{ backgroundColor: clan.secondaryColor }}
                        />
                        <span className="font-display text-sm sm:text-base font-semibold text-[#E7ECF3]">
                          {clan.name}
                        </span>
                        <span className="text-xs text-[#9AA7B7]">({clan.prodiCode})</span>
                      </div>
                      <span
                        className="font-display text-sm sm:text-base font-bold tabular-nums"
                        style={{ color: clan.secondaryColor }}
                      >
                        {percentage === 0 ? '0%' : `${animatedPct.toFixed(1)}%`}
                      </span>
                    </div>

                    {/* Track & Bar (GPU Transform scaleX) */}
                    <div
                      className="w-full h-3.5 rounded-sm bg-[#131B2E] border border-[#444D56]/70 overflow-hidden"
                      role="progressbar"
                      aria-valuenow={percentage}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`Persentase kehadiran ${clan.name}`}
                    >
                      <div
                        className="h-full w-full origin-left will-change-transform"
                        style={{
                          transform: `scaleX(${scaleRatio})`,
                          background: `linear-gradient(90deg, ${clan.primaryColor} 0%, ${clan.secondaryColor} 100%)`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </article>

          {/* 3. Kartu Detail: Total Kehadiran, Jumlah Sesi, dan Rata-Rata per Klan */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {CLANS_DATA.map((clan) => {
              const total = getClanValue(activeCompetition.totals, clan.id);
              const sessions = getClanValue(activeCompetition.sessions, clan.id);
              const average = getClanValue(activeCompetition.averages, clan.id);

              return (
                <article
                  key={clan.id}
                  className="academic-frame rounded-sm p-5 flex flex-col justify-between"
                  style={{ borderTop: `3px solid ${clan.secondaryColor}` }}
                >
                  <div className="flex items-center justify-between border-b border-[#444D56]/50 pb-3 mb-4">
                    <h3 className="font-display text-lg font-bold text-[#E7ECF3]">
                      {clan.name}
                    </h3>
                    <span
                      className="text-[11px] font-display uppercase tracking-widest px-2 py-0.5 rounded-sm border"
                      style={{
                        backgroundColor: `${clan.primaryColor}33`,
                        borderColor: `${clan.secondaryColor}66`,
                        color: clan.secondaryColor,
                      }}
                    >
                      {clan.prodiCode}
                    </span>
                  </div>

                  <dl className="space-y-3 font-body text-base">
                    <div className="flex items-center justify-between">
                      <dt className="text-[#9AA7B7]">Total Kehadiran</dt>
                      <dd className="font-display font-bold text-[#E7ECF3]">
                        {formatNumber(total, dataSource === 'mock')}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-[#9AA7B7]">Jumlah Sesi</dt>
                      <dd className="font-display font-semibold text-[#E7ECF3]">
                        {formatNumber(sessions, dataSource === 'mock')}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#444D56]/40">
                      <dt className="text-[#C3A372]">Rata-Rata / Sesi</dt>
                      <dd className="font-display font-bold text-[#C3A372]">
                        {formatNumber(average, dataSource === 'mock')}
                      </dd>
                    </div>
                  </dl>
                </article>
              );
            })}
          </div>

          {/* Rincian Kehadiran Harian */}
          {activeCompetition.dailyRecords.length > 0 && (
            <article className="academic-frame rounded-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-[#444D56]/60 bg-[#131B2E]/80">
                <h3 className="font-display text-sm sm:text-base uppercase tracking-widest text-[#C3A372]">
                  Rincian Kehadiran Harian
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#444D56] bg-[#131B2E]/50 font-display text-xs uppercase tracking-widest text-[#9AA7B7]">
                      <th className="py-3 px-5">Tanggal</th>
                      <th className="py-3 px-4 text-right text-[#D5564C]">Solarix</th>
                      <th className="py-3 px-4 text-right text-[#4C91BA]">Patronix</th>
                      <th className="py-3 px-4 text-right text-[#83965B]">Vyridian</th>
                      <th className="py-3 px-5 text-right text-[#B5743C]">Levastra</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#444D56]/40 font-body text-base">
                    {activeCompetition.dailyRecords.map((row, idx) => (
                      <tr key={`${row.date}-${idx}`} className="hover:bg-[#1B243B]/50">
                        <td className="py-3 px-5 text-[#E7ECF3]">{row.date}</td>
                        <td className="py-3 px-4 text-right text-[#E7ECF3]">
                          {formatNumber(row.counts.solarix, dataSource === 'mock')}
                        </td>
                        <td className="py-3 px-4 text-right text-[#E7ECF3]">
                          {formatNumber(row.counts.patronix, dataSource === 'mock')}
                        </td>
                        <td className="py-3 px-4 text-right text-[#E7ECF3]">
                          {formatNumber(row.counts.vyridian, dataSource === 'mock')}
                        </td>
                        <td className="py-3 px-5 text-right text-[#E7ECF3]">
                          {formatNumber(row.counts.levastra, dataSource === 'mock')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          )}
        </div>
      ) : (
        <div className="academic-frame rounded-sm p-8 text-center">
          <p className="text-lg font-body text-[#9AA7B7]">
            Belum ada data kehadiran suporter untuk kategori ini.
          </p>
        </div>
      )}
        </div>
      )}
    </section>
  );
}
