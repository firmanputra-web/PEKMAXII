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

const REGISTRATION_SPREADSHEET_URL =
  'https://docs.google.com/spreadsheets/d/1vN_mWID590QBt-CWmGFOWDoz-UhGMT9wv14Q3UUa2dw/edit?usp=sharing';

const SENI_REGISTRATION_URL = 'https://staner.id/PendaftaranLombaSeniPekmaXII';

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
          className="font-display text-[39px] sm:text-[51px] text-[#E7ECF3] font-bold tracking-wide"
          style={{
            textShadow: '0 0 4px rgba(246, 224, 166, 0.75), 0 0 12px rgba(195, 163, 114, 0.5)',
          }}
        >
          🏆CABANG LOMBA🏆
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

      {/* Grid Kartu Mata Lomba dengan Transisi Halus saat Ganti Tab/Filter */}
      <div
        key={`${activeTab}-${activeSub}`}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 animate-filter-enter"
      >
        {filteredCompetitions.map((comp, idx) => (
          <article
            key={comp.id}
            className="rounded-lg bg-[#C3A372] border-4 border-[#856429] p-6 sm:p-7 shadow-md flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 animate-card-in"
            style={{ animationDelay: `${Math.min(idx, 8) * 35}ms` }}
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
              {comp.handbookOptions?.length || comp.guidebookUrl ? (
                <div className="grid grid-cols-2 gap-3">
                  {comp.handbookOptions && comp.handbookOptions.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => setSelectedComp(comp)}
                      className="group/btn relative overflow-hidden py-2.5 px-3 rounded-md bg-[#131B2E] text-white hover:bg-[#0B101D] transition-colors font-display text-xs uppercase tracking-widest font-semibold focus:outline-none focus:ring-2 focus:ring-[#131B2E] cursor-pointer"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg] pointer-events-none"
                      />
                      <span className="relative z-10">Handbook</span>
                    </button>
                  ) : (
                    <a
                      href={comp.guidebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Handbook ${comp.name}`}
                      className="group/btn relative overflow-hidden inline-flex items-center justify-center py-2.5 px-3 rounded-md bg-[#131B2E] text-white hover:bg-[#0B101D] transition-colors font-display text-xs uppercase tracking-widest font-semibold focus:outline-none focus:ring-2 focus:ring-[#131B2E]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg] pointer-events-none"
                      />
                      <span className="relative z-10">Handbook</span>
                    </a>
                  )}
                  <a
                    href={
                      comp.mainCategory === 'seni'
                        ? SENI_REGISTRATION_URL
                        : REGISTRATION_SPREADSHEET_URL
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Pendaftaran ${comp.name}`}
                    className="group/btn relative overflow-hidden inline-flex items-center justify-center py-2.5 px-3 rounded-md bg-[#131B2E] text-white hover:bg-[#0B101D] transition-colors font-display text-xs uppercase tracking-widest font-semibold focus:outline-none focus:ring-2 focus:ring-[#131B2E]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg] pointer-events-none"
                    />
                    <span className="relative z-10">Pendaftaran</span>
                  </a>
                </div>
              ) : (
                <div className="flex justify-center">
                  <a
                    href={
                      comp.mainCategory === 'seni'
                        ? SENI_REGISTRATION_URL
                        : REGISTRATION_SPREADSHEET_URL
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Pendaftaran ${comp.name}`}
                    className="group/btn relative overflow-hidden inline-flex items-center justify-center w-1/2 min-w-[140px] py-2.5 px-3 rounded-md bg-[#131B2E] text-white hover:bg-[#0B101D] transition-colors font-display text-xs uppercase tracking-widest font-semibold focus:outline-none focus:ring-2 focus:ring-[#131B2E]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg] pointer-events-none"
                    />
                    <span className="relative z-10">Pendaftaran</span>
                  </a>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Pop-up Pilihan Handbook Esport (FIFA / Mobile Legends) */}
      {selectedComp?.handbookOptions && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setSelectedComp(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-comp-title"
            className="academic-frame w-full max-w-md rounded-sm p-6 sm:p-8 border border-[#C3A372]/60 bg-[#1B243B]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Pop-up */}
            <div className="flex items-start justify-between gap-4 border-b border-[#444D56]/60 pb-4 mb-5">
              <div>
                <span className="text-[11px] font-display uppercase tracking-widest px-2.5 py-0.5 rounded-sm border border-[#C3A372]/50 bg-[#131B2E] text-[#C3A372] inline-block mb-2">
                  {selectedComp.mainCategory}
                </span>
                <h2
                  id="modal-comp-title"
                  className="font-display text-xl sm:text-2xl text-[#E7ECF3] font-bold tracking-wide"
                >
                  Handbook {selectedComp.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedComp(null)}
                aria-label="Tutup pilihan handbook"
                className="p-2 rounded-sm border border-[#444D56] bg-[#131B2E] text-[#9AA7B7] hover:text-[#C3A372] hover:border-[#C3A372] transition-colors shrink-0 cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Pilihan Cabang Esport */}
            <p className="text-base font-body text-[#E7ECF3]/90 mb-5">
              Pilih cabang game {selectedComp.name} yang ingin Anda lihat handbook-nya:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {selectedComp.handbookOptions.map((option) => (
                <a
                  key={option.label}
                  href={option.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md border border-[#C3A372] bg-[#C3A372] text-[#131B2E] hover:bg-[#C3A372]/90 transition-colors font-display text-xs sm:text-sm uppercase tracking-widest font-bold text-center"
                >
                  <span>{option.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
