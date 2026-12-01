export default function Introduction() {
  return (
    <section
      id="pengenalan"
      aria-labelledby="heading-pengenalan"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Header Seksi Pengenalan */}
      <div className="max-w-3xl mx-auto text-center">
        <span className="text-[15px] uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
          PEKMA XII &amp; Logo Philosophy
        </span>
        <h2
          id="heading-pengenalan"
          className="font-display text-[39px] sm:text-[51px] text-[#E7ECF3] font-bold tracking-wide"
          style={{
            textShadow: '0 0 4px rgba(246, 224, 166, 0.75), 0 0 12px rgba(195, 163, 114, 0.5)',
          }}
        >
          Tentang PEKMA XII
        </h2>
        {/* Narasi Resmi Aeterna Fati Tentatio */}
        <div className="space-y-5 text-left sm:text-center text-[#9AA7B7] font-body text-base sm:text-lg leading-relaxed mt-5">
          <p>
            <strong className="font-semibold">
              <span className="text-[#856429]">PEKMA XII</span>
              <span className="text-[#E7ECF3]">: Aeterna Fati Tentatio</span>
            </strong>{' '}
            menggambarkan ruang penempaan jiwa dan kesiapan mahasiswa di tengah ketidakpastian masa depan. ”Aeterna” berasal dari bahasa Latin yang melambangkan keabadian dan ketangguhan karakter yang tak lekang oleh waktu, ”Fati” merujuk pada takdir atau misteri masa depan yang belum terpetakan, sedangkan ”Tentatio” bermakna ujian ketahanan jiwa, penempaan diri, serta keberanian untuk menyingkap tabir tipu daya
          </p>
        </div>

        <p
          className="mt-6 font-display text-base sm:text-xl uppercase tracking-[0.2em] text-[#856429]"
          style={{
            textShadow: '0 0 2px rgba(246, 224, 166, 0.45), 0 0 6px rgba(195, 163, 114, 0.25)',
          }}
        >
          &ldquo;FORGED IN TRIALS, BOUND FOR ETERNITY&rdquo;
        </p>
      </div>
    </section>
  );
}
