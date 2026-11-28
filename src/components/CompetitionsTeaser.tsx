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

function TrackEmblem({ id }: { id: CompetitionTrack['id'] }) {
  if (id === 'akademik') {
    return (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    );
  }
  if (id === 'olahraga') {
    return (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0" />
      </svg>
    );
  }
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
    </svg>
  );
}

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
              <div className="w-12 h-12 rounded border border-[#C3A372]/40 bg-[#131B2E] flex items-center justify-center text-[#C3A372] mb-5 group-hover:scale-105 transition-transform">
                <TrackEmblem id={track.id} />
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
