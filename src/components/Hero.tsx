import type { CSSProperties } from 'react';
import Image from 'next/image';
import CountdownTimer from './CountdownTimer';
import { PEKMA_LOGO_SRC, SHOW_PEKMA_LOGO } from '@/config/branding';

interface HeroStar {
  top: string;
  left: string;
  size: number;
  kind: 'sparkle' | 'dot';
  color: string;
  duration: string;
  delay: string;
}

const HERO_STARS: HeroStar[] = [
  // Bintang di langit bagian atas
  { top: '7%', left: '12%', size: 12, kind: 'sparkle', color: '#F6E0A6', duration: '4.2s', delay: '0s' },
  { top: '11%', left: '26%', size: 5, kind: 'dot', color: '#E7ECF3', duration: '3.8s', delay: '0.6s' },
  { top: '6%', left: '41%', size: 10, kind: 'sparkle', color: '#E7ECF3', duration: '4.8s', delay: '1.1s' },
  { top: '9%', left: '58%', size: 6, kind: 'dot', color: '#F6E0A6', duration: '4.0s', delay: '0.3s' },
  { top: '7%', left: '74%', size: 13, kind: 'sparkle', color: '#F6E0A6', duration: '4.6s', delay: '1.4s' },
  { top: '13%', left: '88%', size: 5, kind: 'dot', color: '#E7ECF3', duration: '3.6s', delay: '0.8s' },
  { top: '16%', left: '19%', size: 4, kind: 'dot', color: '#C3A372', duration: '5.0s', delay: '1.7s' },
  { top: '15%', left: '66%', size: 11, kind: 'sparkle', color: '#E7ECF3', duration: '4.3s', delay: '0.5s' },
  { top: '19%', left: '82%', size: 10, kind: 'sparkle', color: '#C3A372', duration: '4.9s', delay: '1.2s' },
  { top: '20%', left: '7%', size: 6, kind: 'dot', color: '#F6E0A6', duration: '4.1s', delay: '0.9s' },

  // Kilauan bintang di sekitar tulisan PEKMA XII
  { top: '25%', left: '28%', size: 14, kind: 'sparkle', color: '#F6E0A6', duration: '3.9s', delay: '0.2s' },
  { top: '24%', left: '71%', size: 14, kind: 'sparkle', color: '#F6E0A6', duration: '4.4s', delay: '1.0s' },
  { top: '31%', left: '14%', size: 11, kind: 'sparkle', color: '#E7ECF3', duration: '4.7s', delay: '0.4s' },
  { top: '33%', left: '86%', size: 12, kind: 'sparkle', color: '#F6E0A6', duration: '4.0s', delay: '1.5s' },
  { top: '30%', left: '22%', size: 5, kind: 'dot', color: '#F6E0A6', duration: '3.7s', delay: '1.3s' },
  { top: '29%', left: '78%', size: 5, kind: 'dot', color: '#E7ECF3', duration: '4.5s', delay: '0.7s' },
  { top: '39%', left: '18%', size: 13, kind: 'sparkle', color: '#C3A372', duration: '4.3s', delay: '0.9s' },
  { top: '40%', left: '81%', size: 13, kind: 'sparkle', color: '#C3A372', duration: '4.6s', delay: '0.1s' },
  { top: '44%', left: '10%', size: 5, kind: 'dot', color: '#E7ECF3', duration: '3.9s', delay: '1.6s' },
  { top: '45%', left: '90%', size: 6, kind: 'dot', color: '#F6E0A6', duration: '4.2s', delay: '0.6s' },
  { top: '48%', left: '25%', size: 10, kind: 'sparkle', color: '#F6E0A6', duration: '5.1s', delay: '1.1s' },
  { top: '47%', left: '75%', size: 10, kind: 'sparkle', color: '#E7ECF3', duration: '4.4s', delay: '0.4s' },
];

interface HeroFirefly {
  top: string;
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
}

const HERO_FIREFLIES: HeroFirefly[] = [
  { top: '76%', left: '10%', size: 4, duration: '9.5s', delay: '0s', drift: '16px' },
  { top: '82%', left: '21%', size: 3, duration: '11s', delay: '1.4s', drift: '-14px' },
  { top: '68%', left: '32%', size: 5, duration: '10s', delay: '2.6s', drift: '18px' },
  { top: '85%', left: '44%', size: 3, duration: '12s', delay: '0.8s', drift: '-12px' },
  { top: '74%', left: '56%', size: 4, duration: '9.8s', delay: '3.1s', drift: '15px' },
  { top: '80%', left: '68%', size: 5, duration: '10.6s', delay: '1.9s', drift: '-18px' },
  { top: '70%', left: '79%', size: 3, duration: '11.4s', delay: '0.5s', drift: '12px' },
  { top: '84%', left: '89%', size: 4, duration: '9.2s', delay: '2.2s', drift: '-15px' },
  { top: '58%', left: '15%', size: 3, duration: '10.8s', delay: '4.0s', drift: '14px' },
  { top: '62%', left: '84%', size: 4, duration: '11.8s', delay: '3.4s', drift: '-16px' },
  { top: '54%', left: '40%', size: 3, duration: '12.4s', delay: '4.8s', drift: '10px' },
  { top: '56%', left: '62%', size: 3, duration: '10.4s', delay: '2.8s', drift: '-11px' },
  { top: '90%', left: '28%', size: 4, duration: '11.2s', delay: '5.2s', drift: '17px' },
  { top: '88%', left: '74%', size: 4, duration: '9.6s', delay: '4.2s', drift: '-14px' },
];

export default function Hero() {
  return (
    <section
      aria-label="Hero PEKMA XII: Fortis Spectra"
      className="relative min-h-[88vh] flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 py-16 sm:py-24 overflow-hidden"
    >
      {/* Latar Gambar Kastil Malam Khusus Bagian Hero */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#131B2E]/35 via-[#131B2E]/20 to-[#131B2E]" />
      </div>

      {/* Partikel Kunang-Kunang Emas Melayang Pelan di Latar Langit Malam */}
      <div className="absolute inset-0 pointer-events-none z-[4] overflow-hidden" aria-hidden="true">
        {HERO_FIREFLIES.map((firefly, idx) => (
          <span
            key={idx}
            className="absolute rounded-full animate-firefly"
            style={
              {
                top: firefly.top,
                left: firefly.left,
                width: `${firefly.size}px`,
                height: `${firefly.size}px`,
                backgroundColor: '#F6E0A6',
                boxShadow: '0 0 8px 2px rgba(246, 224, 166, 0.75)',
                '--firefly-duration': firefly.duration,
                '--firefly-delay': firefly.delay,
                '--firefly-drift': firefly.drift,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Efek Kilauan Bintang di Langit & Sekitar Tulisan PEKMA XII */}
      <div className="absolute inset-0 pointer-events-none z-[5] overflow-hidden" aria-hidden="true">
        {HERO_STARS.map((star, idx) => (
          <span
            key={idx}
            className="absolute animate-star-twinkle"
            style={
              {
                top: star.top,
                left: star.left,
                '--star-duration': star.duration,
                '--star-delay': star.delay,
              } as CSSProperties
            }
          >
            {star.kind === 'sparkle' ? (
              <svg
                width={star.size}
                height={star.size}
                viewBox="0 0 24 24"
                fill="none"
                style={{ filter: `drop-shadow(0 0 4px ${star.color})` }}
              >
                <path
                  d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
                  fill={star.color}
                />
              </svg>
            ) : (
              <span
                className="block rounded-full"
                style={{
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  backgroundColor: star.color,
                  boxShadow: `0 0 8px 1px ${star.color}`,
                }}
              />
            )}
          </span>
        ))}
      </div>

      <div className="max-w-4xl mx-auto flex flex-col items-center relative z-10">
        {/* Placeholder Logo Resmi PEKMA XII (dinonaktifkan sementara via SHOW_PEKMA_LOGO) */}
        {SHOW_PEKMA_LOGO && (
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 mb-4">
            <Image
              src={PEKMA_LOGO_SRC}
              alt="Logo Sementara PEKMA XII: Fortis Spectra"
              fill
              sizes="80px"
              className="object-contain"
              priority
            />
          </div>
        )}

        {/* Lockup Judul Utama */}
        <h1 className="flex flex-col items-center">
          <span className="relative inline-block animate-hero-title">
            <span
              className="font-magic text-[65px] sm:text-[101px] md:text-[133px] text-[#C3A372] font-normal leading-none tracking-widest select-none antialiased"
              style={{
                textShadow:
                  '0 0 2px rgba(246, 224, 166, 0.45), 0 0 6px rgba(195, 163, 114, 0.25)',
              }}
            >
              PEKMA XII
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0 font-magic text-[65px] sm:text-[101px] md:text-[133px] font-normal leading-none tracking-widest select-none antialiased text-transparent bg-clip-text animate-gold-metallic pointer-events-none"
            >
              PEKMA XII
            </span>
          </span>
          <span
            className="font-display text-[21px] sm:text-[33px] md:text-[45px] text-[#E7ECF3] tracking-[0.16em] font-semibold mt-1 animate-hero-title"
            style={{ animationDelay: '0.18s' }}
          >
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
      </div>
    </section>
  );
}
