import Link from 'next/link';

interface CompetitionTrack {
  id: 'akademik' | 'olahraga' | 'seni';
  title: string;
  tagline: string;
  icon: string;
  description: string;
  count: string;
}

const TRACKS: CompetitionTrack[] = [
  {
    id: 'akademik',
    title: 'Cabang Akademik',
    tagline: 'Asah Daya Pikir & Ketajaman Intelek',
    icon: '⚜',
    count: '4 Mata Lomba',
    description:
      'Ajang pembuktian kapasitas analitis dan penalaran kritis mahasiswa dalam kompetisi debat, riset, dan adu wawasan perpajakan serta keuangan negara.',
  },
  {
    id: 'olahraga',
    title: 'Cabang Olahraga',
    tagline: 'Kekuatan, Daya Tahan & Sportivitas',
    icon: '⚔',
    count: '11 Mata Lomba',
    description:
      'Gelanggang adu ketangkasan fisik, strategi beregu, dan ketahanan mental di berbagai arena kompetisi atletik dan olahraga populer.',
  },
  {
    id: 'seni',
    title: 'Cabang Seni',
    tagline: 'Harmoni Ekspresi & Kreativitas Jiwa',
    icon: '✧',
    count: '9 Mata Lomba',
    description:
      'Pentas perayaan bakat artistik, olah vokal, seni tari tradisional-modern, dan karya visual yang memancarkan estetika kebhinekaan.',
  },
];

export default function CompetitionsTeaser() {
  return (
    <section
      id="lomba"
      aria-labelledby="heading-lomba"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-[#444D56]/50"
    >
      <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
          Arena Kompetisi
        </span>
        <h2
          id="heading-lomba"
          className="font-display text-2xl sm:text-4xl text-[#E7ECF3] font-bold tracking-wide"
        >
          3 Pilar Cabang Lomba
        </h2>
        <div className="w-32 gold-divider mx-auto my-4">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#C3A372]" />
        </div>
        <p className="text-base sm:text-lg text-[#9AA7B7] font-body max-w-2xl mx-auto">
          Tiga pilar utama ajang penempaan bakat tempat bertemunya gairah, dedikasi, dan
          kehormatan para kontingen.
        </p>
      </div>

      {/* 3 Kartu Besar Elegan — menggunakan Link ke halaman /lomba?tab=... */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TRACKS.map((track) => (
          <Link
            key={track.id}
            href={`/lomba?tab=${track.id}`}
            className="academic-frame rounded-sm p-6 sm:p-8 flex flex-col justify-between hover:border-[#C3A372]/60 transition-all duration-300 group focus:outline-none focus:ring-1 focus:ring-[#C3A372] focus:ring-offset-1 focus:ring-offset-[#131B2E]"
          >
            <div>
              {/* Icon Emblem */}
              <div className="w-12 h-12 rounded border border-[#C3A372]/40 bg-[#131B2E] flex items-center justify-center text-[#C3A372] text-xl mb-5 group-hover:scale-105 transition-transform">
                <span aria-hidden="true">{track.icon}</span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl text-[#E7ECF3] font-bold tracking-wide group-hover:text-[#C3A372] transition-colors">
                {track.title}
              </h3>
              <p className="text-xs uppercase tracking-widest text-[#C3A372] font-display mt-1 mb-1">
                {track.tagline}
              </p>
              <p className="text-xs font-display uppercase tracking-widest text-[#9AA7B7] mb-4">
                {track.count}
              </p>
              <p className="text-base text-[#9AA7B7] font-body leading-relaxed">
                {track.description}
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-[#444D56]/40">
              <span className="inline-flex items-center gap-2 text-xs font-display uppercase tracking-widest text-[#C3A372] group-hover:text-[#E7ECF3] transition-colors">
                <span>Lihat Semua Mata Lomba</span>
                <span
                  aria-hidden="true"
                  className="group-hover:translate-x-1 transition-transform"
                >
                  →
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
