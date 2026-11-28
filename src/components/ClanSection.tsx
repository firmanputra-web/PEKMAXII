import { CLANS_DATA } from '@/data/clans';
import ClanCard from './ClanCard';

export default function ClanSection() {
  return (
    <section
      id="klan"
      aria-labelledby="heading-klan"
      className="scroll-mt-20 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
          Empat Kekuatan, Satu Sinar
        </span>
        <h2
          id="heading-klan"
          className="font-display text-2xl sm:text-4xl text-[#E7ECF3] font-bold tracking-wide"
        >
          Profil 4 Klan
        </h2>
        <p className="text-base sm:text-lg text-[#9AA7B7] font-body max-w-2xl mx-auto mt-3">
          Representasi setara dari empat program studi di PKN STAN yang siap berlaga dengan
          sportivitas dan kehormatan.
        </p>
      </div>

      {/* Grid 4 Klan Setara: 1 kolom di HP, 2 kolom di Tablet, 4 kolom di Desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {CLANS_DATA.map((clan) => (
          <ClanCard key={clan.id} clan={clan} />
        ))}
      </div>

      {/* Spektrum Empat Kekuatan Menuju Satu Cahaya */}
      <div className="mt-12 sm:mt-16 max-w-4xl mx-auto">
        <div className="academic-frame rounded-sm p-6 sm:p-8 text-center mb-6">
          <h3 className="font-display text-lg sm:text-2xl text-[#E7ECF3] font-bold tracking-wide mb-2">
            Spektrum Satu Cahaya
          </h3>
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
