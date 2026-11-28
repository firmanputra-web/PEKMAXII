import type { Metadata } from 'next';
import { CLANS_DATA } from '@/data/clans';
import ClanCard from '@/components/ClanCard';

export const metadata: Metadata = {
  title: 'Profil 4 Klan | PEKMA XII: Fortis Spectra',
  description:
    'Profil empat klan resmi PEKMA XII: Solarix (AP), Patronix (ASP), Vyridian (MAP), dan Levastra (MKN).',
};

export default function KlanPage() {
  return (
    <section
      aria-labelledby="heading-klan-page"
      className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Header Halaman */}
      <header className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
          Empat Kekuatan, Satu Sinar
        </span>
        <h1
          id="heading-klan-page"
          className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#E7ECF3] font-bold tracking-wide"
        >
          Profil 4 Klan
        </h1>
        <div className="w-36 gold-divider mx-auto my-4">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#C3A372]" />
        </div>
        <p className="text-base sm:text-lg text-[#9AA7B7] font-body max-w-2xl mx-auto">
          Empat klan merepresentasikan program studi di PKN STAN, bersaing dengan semangat
          sportivitas dan kehormatan yang setara dalam gelanggang PEKMA XII.
        </p>
      </header>

      {/* Grid 4 Klan: 1 kolom di HP, 2 kolom di Tablet, 4 kolom di Desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {CLANS_DATA.map((clan) => (
          <ClanCard key={clan.id} clan={clan} />
        ))}
      </div>

      {/* Spektrum Empat Kekuatan Menuju Satu Cahaya */}
      <div className="mt-14 max-w-4xl mx-auto">
        <div className="w-32 gold-divider mx-auto mb-6">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#C3A372]" />
        </div>
        <div className="academic-frame rounded-sm p-6 sm:p-8 text-center mb-6">
          <h2 className="font-display text-lg sm:text-2xl text-[#E7ECF3] font-bold tracking-wide mb-2">
            Spektrum Satu Cahaya
          </h2>
          <p className="font-body text-base sm:text-lg text-[#9AA7B7] max-w-2xl mx-auto leading-relaxed">
            Setiap klan menjaga emblem dan energi elemennya sendiri—Api, Air, Tanah, dan Petir—yang berpadu dalam satu spektrum untuk menyalakan cahaya bersama di PEKMA XII.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {CLANS_DATA.map((clan) => (
            <div
              key={clan.id}
              className="p-4 rounded-sm border text-center"
              style={{
                borderColor: `${clan.secondaryColor}50`,
                backgroundColor: `${clan.primaryColor}20`,
              }}
            >
              <span
                className="block font-display text-base font-bold tracking-wider mb-1"
                style={{ color: clan.secondaryColor }}
              >
                {clan.name}
              </span>
              <span className="block text-base font-body text-[#9AA7B7]">
                Emblem: {clan.emblem}
              </span>
              <span className="block text-base font-body text-[#9AA7B7]">
                Elemen: {clan.element}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
