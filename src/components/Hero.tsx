import Image from 'next/image';
import CountdownTimer from './CountdownTimer';
import Link from 'next/link';

export default function Hero() {
  return (
    <section
      aria-label="Hero PEKMA XII: Fortis Spectra"
      className="relative min-h-[85vh] flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 py-16 sm:py-24 overflow-hidden border-b border-[#444D56]/50"
    >
      {/* Background Geometris Tipis Simetris */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center -z-10 opacity-20">
        <div className="w-[320px] h-[320px] sm:w-[540px] sm:h-[540px] border border-[#C3A372] rotate-45 rounded-sm" />
        <div className="absolute w-[380px] h-[380px] sm:w-[620px] sm:h-[620px] border border-[#444D56] rounded-full" />
        <div className="absolute w-[440px] h-[440px] sm:w-[700px] sm:h-[700px] border border-[#C3A372]/40 rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto flex flex-col items-center z-10">
        {/* Placeholder Logo Resmi PEKMA XII (mudah diganti di public/images/pekma-logo.svg) */}
        <div className="relative w-16 h-16 sm:w-20 sm:h-20 mb-4">
          <Image
            src="/images/pekma-logo.svg"
            alt="Logo Sementara PEKMA XII: Fortis Spectra"
            fill
            sizes="80px"
            className="object-contain"
            priority
          />
        </div>

        {/* Emblem Kecil Atas */}
        <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded border border-[#C3A372]/40 bg-[#1B243B]/80 text-[#C3A372]">
          <span className="w-1.5 h-1.5 bg-[#C3A372] rotate-45" />
          <span className="font-display text-[11px] sm:text-xs tracking-[0.25em] uppercase">
            Pekan Mahasiswa PKN STAN
          </span>
          <span className="w-1.5 h-1.5 bg-[#C3A372] rotate-45" />
        </div>

        {/* Lockup Judul Utama */}
        <h1 className="flex flex-col items-center">
          <span className="font-magic text-6xl sm:text-8xl md:text-9xl text-[#C3A372] font-normal leading-none tracking-widest select-none">
            PEKMA XII
          </span>
          <span className="font-display text-2xl sm:text-4xl md:text-5xl text-[#E7ECF3] tracking-[0.18em] font-semibold mt-1">
            ~ FORTIS SPECTRA ~
          </span>
        </h1>

        {/* Pembatas Ornamen Geometris */}
        <div className="w-48 sm:w-64 gold-divider my-4">
          <span className="w-2 h-2 rotate-45 border border-[#C3A372] bg-[#131B2E]" />
        </div>

        {/* Tagline */}
        <p className="font-body italic text-lg sm:text-2xl text-[#C3A372]/95 tracking-wide max-w-xl">
          &ldquo;Different Strengths, One Light&rdquo;
        </p>

        {/* Sub-keterangan Singkat */}
        <p className="mt-3 text-base sm:text-lg text-[#9AA7B7] font-body max-w-2xl leading-relaxed">
          Panggung sinergi dan keunggulan empat klan dalam perhelatan akbar olahraga, seni, dan akademik.
        </p>

        {/* Komponen Countdown Timer */}
        <CountdownTimer />

        {/* Navigasi Aksi Cepat */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-4 w-full sm:w-auto">
          <Link
            href="/klan"
            className="w-full sm:w-auto px-6 py-3 rounded-sm border border-[#C3A372] bg-[#1B243B] text-[#C3A372] hover:bg-[#C3A372] hover:text-[#131B2E] transition-all font-display text-xs sm:text-sm tracking-widest uppercase font-semibold text-center"
          >
            Mengenal 4 Klan
          </Link>
          <Link
            href="/lomba"
            className="w-full sm:w-auto px-6 py-3 rounded-sm border border-[#444D56] bg-transparent text-[#E7ECF3] hover:border-[#C3A372]/60 hover:text-[#C3A372] transition-colors font-display text-xs sm:text-sm tracking-widest uppercase text-center"
          >
            Cabang Lomba
          </Link>
        </div>
      </div>
    </section>
  );
}
