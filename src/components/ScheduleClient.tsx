'use client';

import { useMemo, useState } from 'react';
import { CLANS_DATA, Clan } from '@/data/clans';
import { MainCategory } from '@/data/competitions';
import { SCHEDULE_DATA, ScheduleStatus } from '@/data/schedule';

const CATEGORY_LABELS: Record<'semua' | MainCategory, string> = {
  semua: 'Semua Cabang',
  akademik: 'Akademik',
  olahraga: 'Olahraga',
  seni: 'Seni',
};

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
  const [selectedDate, setSelectedDate] = useState<string>('semua');
  const [selectedCategory, setSelectedCategory] = useState<'semua' | MainCategory>('semua');
  const [selectedClan, setSelectedClan] = useState<'semua' | Clan['id']>('semua');

  const uniqueDates = useMemo(() => {
    const dates = Array.from(new Set(SCHEDULE_DATA.map((item) => item.date)));
    return dates;
  }, []);

  const clanMap = useMemo(() => {
    return new Map(CLANS_DATA.map((c) => [c.id, c]));
  }, []);

  const filteredSchedule = useMemo(() => {
    return SCHEDULE_DATA.filter((item) => {
      if (selectedDate !== 'semua' && item.date !== selectedDate) return false;
      if (selectedCategory !== 'semua' && item.category !== selectedCategory) return false;
      if (selectedClan !== 'semua' && !item.clans.includes(selectedClan)) return false;
      return true;
    });
  }, [selectedDate, selectedCategory, selectedClan]);

  const handleResetFilters = () => {
    setSelectedDate('semua');
    setSelectedCategory('semua');
    setSelectedClan('semua');
  };

  return (
    <section
      aria-labelledby="heading-jadwal"
      className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Header Halaman */}
      <header className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
          Agenda &amp; Hasil Pertandingan
        </span>
        <h1
          id="heading-jadwal"
          className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#E7ECF3] font-bold tracking-wide"
        >
          Jadwal Pertandingan
        </h1>
        <div className="w-36 gold-divider mx-auto my-4">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#C3A372]" />
        </div>
        <p className="text-base sm:text-lg text-[#9AA7B7] font-body max-w-2xl mx-auto">
          Pantau jadwal laga, lokasi venue, serta pembaruan status dan skor pertandingan dari seluruh cabang PEKMA XII.
        </p>
      </header>

      {/* Panel Filter */}
      <div className="academic-frame rounded-sm p-4 sm:p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Filter Tanggal */}
          <div>
            <label
              htmlFor="filter-tanggal"
              className="block text-xs font-display uppercase tracking-widest text-[#C3A372] mb-2"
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
          <div>
            <label
              htmlFor="filter-cabang"
              className="block text-xs font-display uppercase tracking-widest text-[#C3A372] mb-2"
            >
              Cabang Lomba
            </label>
            <select
              id="filter-cabang"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as 'semua' | MainCategory)}
              className="w-full px-3 py-2.5 rounded-sm border border-[#444D56] bg-[#131B2E] text-[#E7ECF3] font-body text-base focus:outline-none focus:border-[#C3A372]"
            >
              {(['semua', 'akademik', 'olahraga', 'seni'] as const).map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_LABELS[cat]}
                </option>
              ))}
            </select>
          </div>

          {/* Filter Klan */}
          <div>
            <label
              htmlFor="filter-klan"
              className="block text-xs font-display uppercase tracking-widest text-[#C3A372] mb-2"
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
        <div className="academic-frame rounded-sm p-8 text-center">
          <p className="text-lg font-body text-[#9AA7B7] mb-4">
            Tidak ada jadwal pertandingan yang sesuai dengan filter yang dipilih.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-5 py-2 rounded-sm border border-[#C3A372] text-[#C3A372] hover:bg-[#C3A372] hover:text-[#131B2E] transition-colors font-display text-xs uppercase tracking-widest"
          >
            Reset Filter
          </button>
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
                    {CATEGORY_LABELS[item.category]}
                  </span>
                  <span
                    className={`text-xs font-display uppercase tracking-wider px-2.5 py-0.5 rounded-sm border ${getStatusBadgeStyle(
                      item.statusType
                    )}`}
                  >
                    {item.statusType}
                  </span>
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
                  {item.clans.map((clanId) => {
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
                  })}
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
                        <span className="text-xs font-display uppercase tracking-widest px-2.5 py-1 rounded-sm border border-[#C3A372]/40 bg-[#131B2E] text-[#C3A372]">
                          {CATEGORY_LABELS[item.category]}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-[#E7ECF3] font-semibold">
                        {item.competitionName}
                      </td>
                      <td className="py-4 px-4">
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
                      </td>
                      <td className="py-4 px-4 text-[#9AA7B7]">{item.venue}</td>
                      <td className="py-4 px-5">
                        <span
                          className={`inline-block text-[11px] font-display uppercase tracking-wider px-2 py-0.5 rounded-sm border mb-1 ${getStatusBadgeStyle(
                            item.statusType
                          )}`}
                        >
                          {item.statusType}
                        </span>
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
