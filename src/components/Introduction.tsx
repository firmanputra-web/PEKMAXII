interface CoreValue {
  step: string;
  name: string;
  trans: string;
  icon: string;
  description: string;
}

const CORE_VALUES: CoreValue[] = [
  {
    step: '01',
    name: 'Courage',
    trans: 'Keberanian',
    icon: '✦',
    description: 'Keberanian mendorong kita menghadapi tantangan, keluar dari zona nyaman, dan melampaui batas diri.',
  },
  {
    step: '02',
    name: 'Growth',
    trans: 'Pertumbuhan',
    icon: '▲',
    description: 'Setiap tantangan membuka ruang bertumbuh untuk menempa proses, pengalaman, dan pembelajaran kita.',
  },
  {
    step: '03',
    name: 'Diversity',
    trans: 'Keberagaman',
    icon: '◆',
    description: 'Pertumbuhan membuat kita mengenali keberagaman kekuatan dari tiap klan yang saling memperkaya.',
  },
  {
    step: '04',
    name: 'Collaboration',
    trans: 'Kolaborasi',
    icon: '⬡',
    description: 'Keberagaman mencapai arti terbesarnya melalui kolaborasi yang menyatukan kekuatan menjadi satu cahaya.',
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
        <span className="text-xs tracking-[0.22em] text-[#C3A372] font-display block mb-2">
          Fondasi Brand &amp; Makna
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

        {/* 2 Paragraf Narasi Resmi Fortis Spectra */}
        <div className="space-y-4 text-left sm:text-center text-[#9AA7B7] font-body text-base sm:text-lg leading-relaxed">
          <p>
            <strong className="text-[#E7ECF3] font-semibold">PEKMA XII: Fortis Spectra</strong> menggambarkan sebuah Prisma Sihir Abadi yang menjadi simbol persatuan keberanian dan keberagaman bakat mahasiswa. Panggung kolaboratif ini mengajak kita mengenali kekuatan diri, mengembangkan potensi di bidang akademik, seni, dan olahraga, serta merayakan sportivitas.
          </p>
          <p>
            Di PEKMA XII, perbedaan keempat klan bukanlah pemisah, melainkan kekuatan yang saling melengkapi untuk membentuk harmoni yang lebih besar. Ketika cahaya dari seluruh kekuatan bersatu, kita menyalakan kembali spektrum kebersamaan di bawah satu lentera.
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
              <span className="block text-[11px] font-display tracking-widest text-[#856429] mb-2">
                {val.step}
              </span>
              <div className="w-9 h-9 sm:w-10 sm:h-10 mx-auto rounded border border-[#C3A372]/40 bg-[#131B2E] flex items-center justify-center text-[#C3A372] mb-3 group-hover:scale-105 transition-transform">
                <span className="text-base sm:text-lg" aria-hidden="true">{val.icon}</span>
              </div>
              <h3 className="font-display text-base sm:text-lg text-[#E7ECF3] font-semibold tracking-wide">
                {val.name}
              </h3>
              <p className="text-xs tracking-widest text-[#C3A372] font-display mt-0.5 mb-2.5">
                {val.trans}
              </p>
            </div>
            <p className="text-base text-[#9AA7B7] font-body leading-relaxed">
              {val.description}
            </p>
          </article>
        ))}
      </div>

      {/* Pesan Utama Brand (Halaman 6 & 8) */}
      <div className="mt-10 sm:mt-12 max-w-3xl mx-auto text-center">
        <blockquote className="academic-frame rounded-sm px-5 py-6 sm:px-8 sm:py-7">
          <p className="font-body italic text-base sm:text-xl text-[#E7ECF3] leading-relaxed">
            &ldquo;Cahaya itu kembali. Bukan karena satu yang terkuat, tetapi karena empat klan yang akhirnya memilih berdiri bersama. Satu cahaya untuk semuanya.&rdquo;
          </p>
        </blockquote>
      </div>
    </section>
  );
}
