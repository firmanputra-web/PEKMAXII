import Image from 'next/image';
import CountdownTimer from './CountdownTimer';
import Link from 'next/link';

export default function Hero() {
  return (
    <section
      aria-label="Hero PEKMA XII: Fortis Spectra"
      className="relative min-h-[88vh] flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 py-16 sm:py-24 overflow-hidden border-b border-[#444D56]/50"
    >
      {/* Ilustrasi Geometris Simetris: Prisma Sihir Abadi & Konvergensi 4 Elemen */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center -z-10" aria-hidden="true">
        <svg
          viewBox="0 0 800 800"
          className="w-[540px] h-[540px] sm:w-[760px] sm:h-[760px] opacity-40"
          fill="none"
        >
          {/* Bingkai Akademik Luar */}
          <circle cx="400" cy="400" r="340" stroke="#444D56" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="400" cy="400" r="280" stroke="#C3A372" strokeOpacity="0.35" strokeWidth="1" />
          <rect
            x="202"
            y="202"
            width="396"
            height="396"
            transform="rotate(45 400 400)"
            stroke="#C3A372"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <rect
            x="240"
            y="240"
            width="320"
            height="320"
            stroke="#444D56"
            strokeOpacity="0.6"
            strokeWidth="1"
          />

          {/* 4 Aliran Spektrum Elemen Menuju Satu Pusat Cahaya */}
          <line x1="90" y1="90" x2="360" y2="360" stroke="#D5564C" strokeOpacity="0.55" strokeWidth="1.5" />
          <line x1="710" y1="90" x2="440" y2="360" stroke="#4C91BA" strokeOpacity="0.55" strokeWidth="1.5" />
          <line x1="90" y1="710" x2="360" y2="440" stroke="#83965B" strokeOpacity="0.55" strokeWidth="1.5" />
          <line x1="710" y1="710" x2="440" y2="440" stroke="#B5743C" strokeOpacity="0.55" strokeWidth="1.5" />

          {/* Titik Energi 4 Klan */}
          <circle cx="150" cy="150" r="4" fill="#D5564C" fillOpacity="0.7" />
          <circle cx="650" cy="150" r="4" fill="#4C91BA" fillOpacity="0.7" />
          <circle cx="150" cy="650" r="4" fill="#83965B" fillOpacity="0.7" />
          <circle cx="650" cy="650" r="4" fill="#B5743C" fillOpacity="0.7" />

          {/* Prisma Pusat Cahaya */}
          <polygon points="400,320 480,400 400,480 320,400" stroke="#C3A372" strokeOpacity="0.5" strokeWidth="1.2" />
        </svg>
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
        <div className="mb-4 inline-flex items-center gap-2.5 px-4 py-1 rounded-sm border border-[#C3A372]/40 bg-[#1B243B]/85 text-[#C3A372]">
          <span className="w-1.5 h-1.5 bg-[#C3A372] rotate-45" />
          <span className="font-display text-xs sm:text-sm tracking-[0.2em]">
            Pekan Mahasiswa PKN STAN
          </span>
          <span className="w-1.5 h-1.5 bg-[#C3A372] rotate-45" />
        </div>

        {/* Lockup Judul Utama */}
        <h1 className="flex flex-col items-center">
          <span className="font-magic text-6xl sm:text-8xl md:text-9xl text-[#C3A372] font-normal leading-none tracking-widest select-none">
            PEKMA XII
          </span>
          <span className="font-display text-2xl sm:text-4xl md:text-5xl text-[#E7ECF3] tracking-[0.16em] font-semibold mt-1">
            ~ Fortis Spectra ~
          </span>
        </h1>

        {/* Pembatas Ornamen Geometris 4 Titik Spektrum */}
        <div className="w-56 sm:w-72 gold-divider my-4">
          <div className="flex items-center gap-1.5 px-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D5564C]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#4C91BA]" />
            <span className="w-2 h-2 rotate-45 border border-[#C3A372] bg-[#131B2E]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#83965B]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#B5743C]" />
          </div>
        </div>

        {/* Brand Essence */}
        <p className="font-body italic text-xl sm:text-2xl text-[#C3A372] tracking-wide max-w-2xl">
          &ldquo;Different Strengths, One Light&rdquo;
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
            href="/klan"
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
