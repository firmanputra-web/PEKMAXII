import Link from 'next/link';
import { CLANS_DATA } from '@/data/clans';
import ClanCard from './ClanCard';

export default function ClanSection() {
  return (
    <section
      id="klan"
      aria-labelledby="heading-klan"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-[#444D56]/50"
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
        <div className="w-32 gold-divider mx-auto my-4">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#C3A372]" />
        </div>
        <p className="text-base sm:text-lg text-[#9AA7B7] font-body max-w-2xl mx-auto">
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

      {/* Tombol menuju halaman profil klan lengkap */}
      <div className="text-center mt-10 sm:mt-12">
        <Link
          href="/klan"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-sm border border-[#C3A372]/70 bg-[#1B243B] text-[#C3A372] hover:bg-[#C3A372] hover:text-[#131B2E] transition-all font-display text-xs sm:text-sm tracking-widest uppercase font-semibold focus:outline-none focus:ring-1 focus:ring-[#C3A372]"
        >
          <span>Lihat Profil Klan Lengkap</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
