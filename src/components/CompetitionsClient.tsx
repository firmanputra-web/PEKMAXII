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
        <span className="text-xs uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
          24 Mata Lomba Resmi
        </span>
        <h1
          id="heading-cabang-lomba"
          className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#E7ECF3] font-bold tracking-wide"
        >
          Cabang Lomba
        </h1>
        <div className="w-36 gold-divider mx-auto my-4">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#C3A372]" />
        </div>
        <p className="text-base sm:text-lg text-[#9AA7B7] font-body max-w-2xl mx-auto">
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
            className="academic-frame rounded-sm p-5 sm:p-6 flex flex-col justify-between hover:border-[#C3A372]/70 transition-all duration-300 group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-display uppercase tracking-widest px-2.5 py-0.5 rounded-sm border border-[#C3A372]/40 bg-[#131B2E] text-[#C3A372]">
                  {comp.subCategory}
                </span>
                <span className="text-xs font-body text-[#9AA7B7] capitalize">
                  {comp.mainCategory}
                </span>
              </div>

              <h2
                title={comp.name}
                className="font-display text-lg sm:text-xl text-[#E7ECF3] font-bold tracking-wide leading-snug line-clamp-2 mb-2 group-hover:text-[#C3A372] transition-colors"
              >
                {comp.name}
              </h2>

              <p className="text-base text-[#9AA7B7] font-body leading-relaxed line-clamp-3">
                {comp.shortDesc}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#444D56]/50 space-y-2">
              <p className="text-base font-body text-[#E7ECF3]/90 flex items-start gap-2">
                <span className="text-[#C3A372] shrink-0" aria-hidden="true">◷</span>
                <span>{comp.dateTime}</span>
              </p>
              <p className="text-base font-body text-[#9AA7B7] flex items-start gap-2">
                <span className="text-[#C3A372] shrink-0" aria-hidden="true">⌖</span>
                <span>{comp.venue}</span>
              </p>
              <button
                type="button"
                onClick={() => setSelectedComp(comp)}
                className="w-full mt-3 py-2.5 px-4 rounded-sm border border-[#C3A372]/60 bg-[#131B2E] text-[#C3A372] hover:bg-[#C3A372] hover:text-[#131B2E] transition-colors font-display text-xs uppercase tracking-widest font-semibold focus:outline-none focus:ring-1 focus:ring-[#C3A372]"
              >
                Lihat Detail &amp; Guidebook
              </button>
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
