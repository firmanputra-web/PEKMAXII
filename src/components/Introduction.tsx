export default function Introduction() {
  return (
    <section
      id="pengenalan"
      aria-labelledby="heading-pengenalan"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Header Seksi Pengenalan */}
      <div className="max-w-3xl mx-auto text-center">
        <span className="text-xs tracking-[0.22em] text-[#C3A372] font-display block mb-2">
          Fondasi Brand &amp; Makna
        </span>
        <h2
          id="heading-pengenalan"
          className="font-display text-2xl sm:text-4xl text-[#E7ECF3] font-bold tracking-wide"
        >
          Tentang PEKMA XII
        </h2>
        {/* 2 Paragraf Narasi Resmi Fortis Spectra */}
        <div className="space-y-4 text-left sm:text-center text-[#9AA7B7] font-body text-base sm:text-lg leading-relaxed mt-4">
          <p>
            <strong className="text-[#E7ECF3] font-semibold">PEKMA XII: Fortis Spectra</strong> menggambarkan sebuah Prisma Sihir Abadi yang menjadi simbol persatuan keberanian dan keberagaman bakat mahasiswa. Panggung kolaboratif ini mengajak kita mengenali kekuatan diri, mengembangkan potensi di bidang akademik, seni, dan olahraga, serta merayakan sportivitas.
          </p>
          <p>
            Di PEKMA XII, perbedaan keempat klan bukanlah pemisah, melainkan kekuatan yang saling melengkapi untuk membentuk harmoni yang lebih besar. Ketika cahaya dari seluruh kekuatan bersatu, kita menyalakan kembali spektrum kebersamaan di bawah satu lentera.
          </p>
        </div>
      </div>
    </section>
  );
}
