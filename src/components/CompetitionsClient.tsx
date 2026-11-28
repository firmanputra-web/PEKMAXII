'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  COMPETITIONS_DATA,
  Competition,
  MAIN_TABS,
  MainCategory,
  SUB_FILTERS,
  SubCategory,
} from '@/data/competitions';

function isValidMainCategory(value: string | null): value is MainCategory {
  return value === 'akademik' || value === 'olahraga' || value === 'seni';
}

function TrophyIcon() {
  return (
    <svg
      className="inline-block w-[0.95em] h-[0.95em] align-middle shrink-0"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="trophyGold" x1="16" y1="8" x2="48" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="35%" stopColor="#F5C451" />
          <stop offset="75%" stopColor="#D4942A" />
          <stop offset="100%" stopColor="#9C6514" />
        </linearGradient>
        <linearGradient id="trophyRim" x1="14" y1="8" x2="50" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C98A24" />
          <stop offset="40%" stopColor="#FFE999" />
          <stop offset="100%" stopColor="#A66B16" />
        </linearGradient>
        <linearGradient id="trophyPlaque" x1="20" y1="45" x2="44" y2="55" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F7CE68" />
          <stop offset="50%" stopColor="#E0A538" />
          <stop offset="100%" stopColor="#B87B1E" />
        </linearGradient>
      </defs>
      {/* Left & Right Handles */}
      <path
        d="M16 14H10C8 14 7 15.5 7.5 18C8.5 23.5 12 28 18 29"
        stroke="url(#trophyGold)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M48 14H54C56 14 57 15.5 56.5 18C55.5 23.5 52 28 46 29"
        stroke="url(#trophyGold)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Cup Body */}
      <path
        d="M15 11H49C49 26 42 36 32 37C22 36 15 26 15 11Z"
        fill="url(#trophyGold)"
        stroke="#8C5810"
        strokeWidth="1"
      />
      {/* Top Rim */}
      <rect x="13" y="8" width="38" height="4.5" rx="2.25" fill="url(#trophyRim)" stroke="#8C5810" strokeWidth="0.8" />
      {/* Stem */}
      <rect x="29" y="36" width="6" height="6" fill="url(#trophyGold)" stroke="#8C5810" strokeWidth="0.8" />
      <ellipse cx="32" cy="43" rx="9" ry="2.2" fill="url(#trophyGold)" stroke="#8C5810" strokeWidth="0.8" />
      {/* Wooden Base */}
      <rect x="19" y="44" width="26" height="11" rx="1" fill="#A64D24" stroke="#6E2E10" strokeWidth="1" />
      <rect x="14" y="54.5" width="36" height="4" rx="1" fill="#8C3D19" stroke="#5C240B" strokeWidth="1" />
      {/* Gold Plaque & Star */}
      <rect x="21.5" y="46" width="21" height="7" rx="0.8" fill="url(#trophyPlaque)" stroke="#8C5810" strokeWidth="0.6" />
      <path
        d="M32 46.8L33.1 49L35.5 49.3L33.7 51L34.2 53.4L32 52.2L29.8 53.4L30.3 51L28.5 49.3L30.9 49L32 46.8Z"
        fill="#A66B16"
        stroke="#FFF0B3"
        strokeWidth="0.4"
      />
    </svg>
  );
}

export default function CompetitionsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const tabParam = searchParams.get('tab');
  const activeTab: MainCategory = isValidMainCategory(tabParam) ? tabParam : 'akademik';

  const [subByTab, setSubByTab] = useState<Partial<Record<MainCategory, 'Semua' | SubCategory>>>({});
  const [selectedComp, setSelectedComp] = useState<Competition | null>(null);

  const activeSub = subByTab[activeTab] ?? 'Semua';
  const setActiveSub = (sub: 'Semua' | SubCategory) => {
    setSubByTab((prev) => ({ ...prev, [activeTab]: sub }));
  };

  // Tutup modal dengan tombol Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedComp(null);
      }
    };
    if (selectedComp) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedComp]);

  const handleSelectTab = (tab: MainCategory) => {
    setSubByTab((prev) => ({ ...prev, [tab]: 'Semua' }));
    router.replace(`/lomba?tab=${tab}`, { scroll: false });
  };

  const currentSubFilters = SUB_FILTERS[activeTab];

  const filteredCompetitions = useMemo(() => {
    return COMPETITIONS_DATA.filter((item) => {
      if (item.mainCategory !== activeTab) return false;
      if (activeSub !== 'Semua' && item.subCategory !== activeSub) return false;
      return true;
    });
  }, [activeTab, activeSub]);

  return (
    <section
      aria-labelledby="heading-cabang-lomba"
      className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Header Halaman */}
      <header className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
        <span className="text-[15px] uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
          24 Mata Lomba Resmi
        </span>
        <h1
          id="heading-cabang-lomba"
          className="font-display text-[39px] sm:text-[51px] text-[#E7ECF3] font-bold tracking-wide inline-flex items-center justify-center gap-2 sm:gap-3"
          style={{
            textShadow: '0 0 4px rgba(246, 224, 166, 0.75), 0 0 12px rgba(195, 163, 114, 0.5)',
          }}
        >
          <TrophyIcon />
          <span>CABANG LOMBA</span>
          <TrophyIcon />
        </h1>
        <p className="text-base sm:text-lg text-[#9AA7B7] font-body max-w-2xl mx-auto mt-3">
          Pilih cabang utama dan kategori di bawah untuk melihat jadwal pelaksanaan, lokasi venue, serta dokumen guidebook resmi masing-masing mata lomba.
        </p>
      </header>

      {/* Navigasi Lapis 1: Tab Utama (Akademik | Olahraga | Seni) */}
      <div
        role="tablist"
        aria-label="Kategori Utama Cabang Lomba"
        className="grid grid-cols-3 gap-2 sm:gap-4 max-w-2xl mx-auto mb-6"
      >
        {MAIN_TABS.map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => handleSelectTab(tab.id)}
              className={`px-3 py-3 sm:px-5 sm:py-4 rounded-sm border text-center transition-all focus:outline-none focus:ring-1 focus:ring-[#C3A372] ${
                isSelected
                  ? 'border-[#C3A372] bg-[#1B243B] text-[#C3A372]'
                  : 'border-[#444D56] bg-[#131B2E]/80 text-[#9AA7B7] hover:border-[#C3A372]/50 hover:text-[#E7ECF3]'
              }`}
            >
              <span className="block font-display text-sm sm:text-base font-bold tracking-wider">
                {tab.label}
              </span>
              <span className="block text-[11px] sm:text-xs font-body text-[#9AA7B7] mt-0.5">
                {tab.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Navigasi Lapis 2: Sub-Filter Pill Buttons */}
      <div
        role="group"
        aria-label="Sub-kategori Mata Lomba"
        className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10"
      >
        <button
          type="button"
          onClick={() => setActiveSub('Semua')}
          aria-pressed={activeSub === 'Semua'}
          className={`px-4 py-1.5 rounded-full text-sm font-body border transition-colors focus:outline-none focus:ring-1 focus:ring-[#C3A372] ${
            activeSub === 'Semua'
              ? 'border-[#C3A372] bg-[#C3A372] text-[#131B2E] font-semibold'
              : 'border-[#444D56] bg-[#1B243B]/60 text-[#9AA7B7] hover:border-[#C3A372]/60 hover:text-[#E7ECF3]'
          }`}
        >
          Semua
        </button>
        {currentSubFilters.map((sub) => {
          const isSubSelected = activeSub === sub;
          return (
            <button
              key={sub}
              type="button"
              onClick={() => setActiveSub(sub)}
              aria-pressed={isSubSelected}
              className={`px-4 py-1.5 rounded-full text-sm font-body border transition-colors focus:outline-none focus:ring-1 focus:ring-[#C3A372] ${
                isSubSelected
                  ? 'border-[#C3A372] bg-[#C3A372] text-[#131B2E] font-semibold'
                  : 'border-[#444D56] bg-[#1B243B]/60 text-[#9AA7B7] hover:border-[#C3A372]/60 hover:text-[#E7ECF3]'
              }`}
            >
              {sub}
            </button>
          );
        })}
      </div>

      {/* Grid Kartu Mata Lomba */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {filteredCompetitions.map((comp) => (
          <article
            key={comp.id}
            className="rounded-lg bg-[#C3A372] border-4 border-[#856429] p-6 sm:p-7 shadow-md flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
          >
            <div>
              <h2
                title={comp.name}
                className="font-display text-lg sm:text-xl text-[#131B2E] font-bold tracking-wide leading-snug line-clamp-2 mb-2"
              >
                {comp.name}
              </h2>

              <p className="text-base text-[#131B2E]/85 font-body leading-relaxed line-clamp-3">
                {comp.shortDesc}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#131B2E]/20">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedComp(comp)}
                  className="py-2.5 px-3 rounded-md bg-[#131B2E] text-white hover:bg-[#0B101D] transition-colors font-display text-xs uppercase tracking-widest font-semibold focus:outline-none focus:ring-2 focus:ring-[#131B2E] cursor-pointer"
                >
                  Handbook
                </button>
                <button
                  type="button"
                  onClick={() => alert('Tautan pendaftaran akan segera ditautkan oleh panitia.')}
                  className="py-2.5 px-3 rounded-md bg-[#131B2E] text-white hover:bg-[#0B101D] transition-colors font-display text-xs uppercase tracking-widest font-semibold focus:outline-none focus:ring-2 focus:ring-[#131B2E] cursor-pointer"
                >
                  Pendaftaran
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Modal Detail Mata Lomba */}
      {selectedComp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setSelectedComp(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-comp-title"
            className="academic-frame w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-sm p-6 sm:p-8 border border-[#C3A372]/60 bg-[#1B243B]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex items-start justify-between gap-4 border-b border-[#444D56]/60 pb-4 mb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[11px] font-display uppercase tracking-widest px-2.5 py-0.5 rounded-sm border border-[#C3A372]/50 bg-[#131B2E] text-[#C3A372]">
                    {selectedComp.mainCategory}
                  </span>
                  <span className="text-[11px] font-display uppercase tracking-widest px-2.5 py-0.5 rounded-sm border border-[#444D56] bg-[#131B2E] text-[#9AA7B7]">
                    {selectedComp.subCategory}
                  </span>
                </div>
                <h2
                  id="modal-comp-title"
                  className="font-display text-xl sm:text-2xl text-[#E7ECF3] font-bold tracking-wide"
                >
                  {selectedComp.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedComp(null)}
                aria-label="Tutup detail mata lomba"
                className="p-2 rounded-sm border border-[#444D56] bg-[#131B2E] text-[#9AA7B7] hover:text-[#C3A372] hover:border-[#C3A372] transition-colors shrink-0"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Konten Detail */}
            <div className="space-y-5 font-body">
              <p className="text-base sm:text-lg text-[#E7ECF3]/95 leading-relaxed">
                {selectedComp.shortDesc}
              </p>

              <dl className="grid grid-cols-1 gap-3 p-4 rounded-sm border border-[#444D56]/70 bg-[#131B2E]/80">
                <div>
                  <dt className="text-xs font-display uppercase tracking-widest text-[#C3A372]">
                    Tanggal &amp; Waktu
                  </dt>
                  <dd className="text-base text-[#E7ECF3] mt-0.5">
                    {selectedComp.dateTime}
                  </dd>
                </div>
                <div className="pt-2 border-t border-[#444D56]/40">
                  <dt className="text-xs font-display uppercase tracking-widest text-[#C3A372]">
                    Lokasi / Venue
                  </dt>
                  <dd className="text-base text-[#E7ECF3] mt-0.5">
                    {selectedComp.venue}
                  </dd>
                </div>
              </dl>

              {/* Tombol Unduh Guidebook */}
              <div>
                <a
                  href={selectedComp.guidebookUrl}
                  onClick={(e) => {
                    if (selectedComp.guidebookUrl.startsWith('#')) {
                      e.preventDefault();
                      alert('Dokumen Guidebook (PDF) akan segera ditautkan oleh panitia.');
                    }
                  }}
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-sm border border-[#C3A372] bg-[#C3A372] text-[#131B2E] hover:bg-[#C3A372]/90 transition-colors font-display text-xs sm:text-sm uppercase tracking-widest font-bold"
                >
                  <span>Unduh Guidebook (PDF)</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>

              {/* Seksi Bagan Pertandingan (Bracket) */}
              <div className="pt-4 border-t border-[#444D56]/60">
                <h3 className="font-display text-sm uppercase tracking-widest text-[#C3A372] mb-2">
                  Bagan Pertandingan (Bracket)
                </h3>
                <div className="p-4 rounded-sm border border-dashed border-[#444D56] bg-[#131B2E]/60 text-center">
                  <p className="text-base text-[#9AA7B7] italic">
                    {selectedComp.bracketStatus}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
