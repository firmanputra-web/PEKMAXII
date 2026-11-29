import Image from 'next/image';
import CountdownTimer from './CountdownTimer';
import Link from 'next/link';

export default function Hero() {
  return (
    <section
      aria-label="Hero PEKMA XII: Fortis Spectra"
      className="relative min-h-[88vh] flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 py-16 sm:py-24 overflow-hidden"
    >
      {/* Latar Belakang Ilustrasi Kastil (Khusus Hero Section) */}
      <div className="absolute inset-0 pointer-events-none -z-10" aria-hidden="true">
        <Image
          src="/images/hero-castle-bg.jpg"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#131B2E]/25 via-[#131B2E]/10 to-[#131B2E]" />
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

        {/* Lockup Judul Utama */}
        <h1 className="flex flex-col items-center">
          <span
            className="font-magic text-[65px] sm:text-[101px] md:text-[133px] text-[#C3A372] font-normal leading-none tracking-widest select-none antialiased"
            style={{
              textShadow:
                '0 0 2px rgba(246, 224, 166, 0.45), 0 0 6px rgba(195, 163, 114, 0.25)',
            }}
          >
            PEKMA XII
          </span>
          <span className="font-display text-[21px] sm:text-[33px] md:text-[45px] text-[#E7ECF3] tracking-[0.16em] font-semibold mt-1">
            ~AETERNA FATI TENTATIO~
          </span>
        </h1>

        {/* Brand Essence */}
        <p className="font-body italic text-xl sm:text-2xl text-[#C3A372] tracking-wide max-w-2xl mt-4">
          &ldquo;FORGED IN TRIALS, BOUND FOR ETERNITY&rdquo;
        </p>

        {/* Sub-keterangan Singkat (Tone of Voice: aktif, tegas, inklusif) */}
        <p className="mt-3 text-base sm:text-lg text-[#9AA7B7] font-body max-w-2xl leading-relaxed">
          Empat kekuatan. Satu perjalanan. Satu cahaya. Kita hadir bersama di gelanggang akademik, seni, dan olahraga untuk bertumbuh dan saling melengkapi.
        </p>

        {/* Komponen Countdown Timer */}
        <CountdownTimer />

        {/* Navigasi Aksi Cepat */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-4 w-full sm:w-auto">
          <Link
            href="/#klan"
            className="w-full sm:w-auto px-7 py-3 rounded-sm border border-[#C3A372] bg-[#1B243B] text-[#C3A372] hover:bg-[#C3A372] hover:text-[#131B2E] transition-all font-display text-sm tracking-wider font-semibold text-center"
          >
            Mengenal 4 Klan
          </Link>
          <Link
            href="/lomba"
            className="w-full sm:w-auto px-7 py-3 rounded-sm border border-[#444D56] bg-transparent text-[#E7ECF3] hover:border-[#C3A372]/60 hover:text-[#C3A372] transition-colors font-display text-sm tracking-wider text-center"
          >
            Jelajahi Cabang Lomba
          </Link>
        </div>
      </div>
    </section>
  );
}
