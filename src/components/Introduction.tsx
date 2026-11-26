interface CoreValue {
  name: string;
  trans: string;
  icon: string;
  description: string;
}

const CORE_VALUES: CoreValue[] = [
  {
    name: 'Courage',
    trans: 'Keberanian',
    icon: '✦',
    description: 'Keteguhan hati untuk berkompetisi secara sportif dan menjunjung kejujuran dalam setiap laga.',
  },
  {
    name: 'Growth',
    trans: 'Pertumbuhan',
    icon: '▲',
    description: 'Menjadikan setiap tantangan sebagai ruang belajar guna menempa potensi diri hingga batas tertinggi.',
  },
  {
    name: 'Diversity',
    trans: 'Keberagaman',
    icon: '◆',
    description: 'Merayakan keunikan warna dan karakter dari setiap program studi dalam harmoni kebersamaan.',
  },
  {
    name: 'Collaboration',
    trans: 'Kolaborasi',
    icon: '⬡',
    description: 'Membangun sinergi kokoh antarmahasiswa untuk mewujudkan kejayaan bersama di bawah satu lentera.',
  },
];

export default function Introduction() {
  return (
    <section
      id="pengenalan"
      aria-labelledby="heading-pengenalan"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-[#444D56]/50"
    >
      {/* Header Seksi Pengenalan */}
      <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
          Pilar Kehormatan
        </span>
        <h2
          id="heading-pengenalan"
          className="font-display text-2xl sm:text-4xl text-[#E7ECF3] font-bold tracking-wide"
        >
          Tentang PEKMA XII
        </h2>
        <div className="w-32 gold-divider mx-auto my-4">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#C3A372]" />
        </div>

        {/* 2 Paragraf Narasi Fortis Spectra */}
        <div className="space-y-4 text-left sm:text-center text-[#9AA7B7] font-body text-base sm:text-lg leading-relaxed">
          <p>
            <strong className="text-[#E7ECF3] font-semibold">PEKMA XII: Fortis Spectra</strong> hadir sebagai perhelatan akbar tahunan yang menjadi wadah persatuan seluruh mahasiswa Politeknik Keuangan Negara STAN. Mengusung filosofi spektrum kekuatan yang bersinar dalam satu kesatuan, festival ini merajut semangat sportivitas dan intelektualitas ke dalam gelanggang kompetisi yang bermartabat.
          </p>
          <p>
            Lebih dari sekadar ajang perlombaan, Fortis Spectra merupakan panggung kolaboratif yang inklusif untuk mengembangkan seluruh potensi mahasiswa di bidang akademik, seni, dan olahraga. Melalui persaingan yang sehat, setiap kontingen saling menginspirasi dan memperkuat ikatan persaudaraan demi melahirkan generasi pembelajar yang tangguh dan berintegritas.
          </p>
        </div>
      </div>

      {/* 4 Kartu Nilai Utama: Grid 2x2 di Mobile, 4 Kolom di Desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        {CORE_VALUES.map((val) => (
          <article
            key={val.name}
            className="academic-frame rounded-sm p-4 sm:p-6 text-center flex flex-col justify-between hover:border-[#C3A372]/60 transition-all duration-300 group"
          >
            <div>
              <div className="w-8 h-8 sm:w-10 sm:h-10 mx-auto rounded border border-[#C3A372]/40 bg-[#131B2E] flex items-center justify-center text-[#C3A372] mb-3 group-hover:scale-105 transition-transform">
                <span className="text-base sm:text-lg">{val.icon}</span>
              </div>
              <h3 className="font-display text-base sm:text-lg text-[#E7ECF3] font-semibold tracking-wide">
                {val.name}
              </h3>
              <p className="text-xs uppercase tracking-widest text-[#C3A372] font-display mt-0.5 mb-2.5">
                {val.trans}
              </p>
            </div>
            <p className="text-xs sm:text-sm text-[#9AA7B7] font-body leading-relaxed">
              {val.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
