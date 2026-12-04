import Image from 'next/image';
import { PEKMA_LOGO_SRC, SHOW_PEKMA_LOGO } from '@/config/branding';

function FlowingGoldenWaveDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto my-5 w-64 sm:w-80 h-6 overflow-hidden pointer-events-none select-none"
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
      }}
    >
      <svg
        viewBox="0 0 260 24"
        className="w-full h-full animate-intro-wave"
        fill="none"
        style={{ filter: 'drop-shadow(0 0 6px rgba(250, 204, 21, 0.85))' }}
      >
        {/* Titik awal di kiri */}
        <circle cx="8" cy="12" r="2.5" fill="#FDE047" />
        {/* Garis bergelombang melingkar-lingkar dari kiri ke kanan */}
        <path
          d="M18 12 Q29 5 40 12 T62 12"
          stroke="#FACC15"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M72 12 Q83 5 94 12 T116 12"
          stroke="#FACC15"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M126 12 Q137 5 148 12 T170 12"
          stroke="#FACC15"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M180 12 Q191 5 202 12 T224 12"
          stroke="#FACC15"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Bagian ujung dengan kepala panah kecil di kanan */}
        <path
          d="M232 12 Q240 6 248 12"
          stroke="#FACC15"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path d="M254 12 L245 8.5 L247 12 L245 15.5 Z" fill="#FDE047" />
        <circle cx="249" cy="12" r="1" fill="#131B2E" />
      </svg>
    </div>
  );
}

export default function Introduction() {
  return (
    <section
      id="pengenalan"
      aria-labelledby="heading-pengenalan"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Header Seksi Pengenalan */}
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-[15px] uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
          Tentang PEKMA XII
        </span>
        <h2
          id="heading-pengenalan"
          className="font-display text-[39px] sm:text-[51px] text-[#E7ECF3] font-bold tracking-wide"
          style={{
            textShadow: '0 0 4px rgba(246, 224, 166, 0.75), 0 0 12px rgba(195, 163, 114, 0.5)',
          }}
        >
          PEKMA XII &amp; Logo Philosophy
        </h2>

        {/* Efek Garis Bergelombang Emas Bergerak Kiri ke Kanan */}
        <FlowingGoldenWaveDivider />

        {/* Bingkai Kotak Filosofi PEKMA XII */}
        <div
          className="mt-6 rounded-2xl border-[3px] border-[#856429] bg-[#98A4BC] p-6 sm:p-10 shadow-[0_0_18px_rgba(133,100,41,0.35)]"
        >
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
            {SHOW_PEKMA_LOGO && (
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 shrink-0">
                <Image
                  src={PEKMA_LOGO_SRC}
                  alt="Logo Resmi PEKMA XII"
                  fill
                  sizes="(max-width: 640px) 128px, 160px"
                  className="object-contain"
                />
              </div>
            )}

            <p className="text-left text-[#9AA7B7] font-body text-base sm:text-lg leading-relaxed">
              <strong className="font-semibold">
                <span className="text-[#856429]">PEKMA XII</span>
                <span className="text-[#E7ECF3]">: Aeterna Fati Tentatio</span>
              </strong>{' '}
              menggambarkan ruang penempaan jiwa dan kesiapan mahasiswa di tengah ketidakpastian masa depan. ”Aeterna” berasal dari bahasa Latin yang melambangkan keabadian dan ketangguhan karakter yang tak lekang oleh waktu, ”Fati” merujuk pada takdir atau misteri masa depan yang belum terpetakan, sedangkan ”Tentatio” bermakna ujian ketahanan jiwa, penempaan diri, serta keberanian untuk menyingkap tabir tipu daya
            </p>
          </div>

          <p
            className="mt-8 text-center font-display text-base sm:text-xl uppercase tracking-[0.2em] text-[#856429]"
            style={{
              textShadow: '0 0 2px rgba(246, 224, 166, 0.45), 0 0 6px rgba(195, 163, 114, 0.25)',
            }}
          >
            &ldquo;FORGED IN TRIALS, BOUND FOR ETERNITY&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
