'use client';

import { useId, useState, type MouseEvent } from 'react';
import Image from 'next/image';
import { Clan } from '@/data/clans';

interface ClanCardProps {
  clan: Clan;
  index?: number;
  isVisible?: boolean;
}

function FallbackEmblem({ clanId, color }: { clanId: Clan['id']; color: string }) {
  if (clanId === 'solarix') {
    return (
      <svg className="w-16 h-16" style={{ color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
      </svg>
    );
  }
  if (clanId === 'patronix') {
    return (
      <svg className="w-16 h-16" style={{ color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    );
  }
  if (clanId === 'vyridian') {
    return (
      <svg className="w-16 h-16" style={{ color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582" />
      </svg>
    );
  }
  return (
    <svg className="w-16 h-16" style={{ color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  );
}

function InstagramIcon() {
  const gradId = useId();
  return (
    <svg
      className="w-5 h-5 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="2"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6246EA" />
          <stop offset="35%" stopColor="#B8299E" />
          <stop offset="70%" stopColor="#E94545" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" stroke={`url(#${gradId})`} />
      <circle cx="12" cy="12" r="4" stroke={`url(#${gradId})`} />
      <circle cx="17.25" cy="6.75" r="1.1" fill={`url(#${gradId})`} />
    </svg>
  );
}

const BORDER_GLINT_GRADIENT =
  'conic-gradient(from 0deg, transparent 0deg, transparent 295deg, rgba(255,255,255,0.3) 322deg, rgba(255,255,255,0.95) 342deg, #ffffff 350deg, rgba(255,255,255,0.85) 356deg, transparent 360deg)';

export default function ClanCard({ clan, index = 0, isVisible = true }: ClanCardProps) {
  const [imageError, setImageError] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 10).toFixed(2)),
      rotateY: Number((x * 10).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <article
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative h-full flex flex-col rounded-lg p-[4px] shadow-md transition-transform duration-200 ease-out"
        style={{
          transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Aura Pendaran Warna Khas Klan saat Hover */}
        <div
          className="absolute -inset-1 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
          style={{
            boxShadow: `0 0 28px 4px ${clan.glowColor}`,
          }}
          aria-hidden="true"
        />

        {/* Pendaran Kilauan Cahaya Putih Halus di Sekitar Tepi Kartu */}
        <div
          className="absolute -inset-[3px] rounded-[11px] overflow-hidden blur-[4px] opacity-80 pointer-events-none z-0"
          aria-hidden="true"
        >
          <div
            className="absolute left-1/2 top-1/2 w-[240%] aspect-square animate-border-glint"
            style={{
              animationDelay: clan.glintDelay,
              background: BORDER_GLINT_GRADIENT,
            }}
          />
        </div>

        {/* Garis Tepi Berwarna Klan + Kilauan Cahaya Putih yang Bergerak Mengelilingi */}
        <div
          className="absolute inset-0 rounded-lg overflow-hidden pointer-events-none z-[1]"
          aria-hidden="true"
        >
          <div className="absolute inset-0" style={{ backgroundColor: clan.borderColor }} />
          <div
            className="absolute left-1/2 top-1/2 w-[240%] aspect-square animate-border-glint"
            style={{
              animationDelay: clan.glintDelay,
              background: BORDER_GLINT_GRADIENT,
            }}
          />
        </div>

        {/* Isi Kartu Klan */}
        <div className="relative z-10 flex-1 w-full flex flex-col items-center justify-between rounded-[4px] bg-[#C3A372] p-6 sm:p-7">
          {/* Floating Crest: Terangkat halus dengan drop-shadow saat di-hover */}
          <div className="transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03] group-hover:drop-shadow-[0_12px_16px_rgba(19,27,46,0.45)]">
            <div className="relative w-40 h-40 sm:w-48 sm:h-48 mx-auto my-2 flex items-center justify-center animate-clan-float">
              {!imageError ? (
                <Image
                  src={clan.logoUrl}
                  alt={`Emblem resmi klan ${clan.name}`}
                  fill
                  sizes="(max-width: 640px) 160px, 192px"
                  className="object-contain"
                  onError={() => setImageError(true)}
                  priority={false}
                />
              ) : (
                <FallbackEmblem clanId={clan.id} color="#131B2E" />
              )}
            </div>
          </div>

          {/* Nama Klan */}
          <h3 className="font-display text-xl sm:text-2xl text-[#131B2E] font-bold tracking-wider mt-4 mb-6 text-center">
            {clan.name}
          </h3>

          {/* Tombol Instagram di Tengah */}
          <div className="w-full flex items-center justify-center mt-auto">
            <a
              href={clan.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${clan.name}`}
              className="w-11 h-11 rounded-md bg-white hover:bg-neutral-100 shadow-sm flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#131B2E]"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
