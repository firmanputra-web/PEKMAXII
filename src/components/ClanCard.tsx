'use client';

import { useId, useState, type CSSProperties, type MouseEvent } from 'react';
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

function CornerFiligree({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={`w-6 h-6 pointer-events-none select-none ${className}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Gulungan filigree klasik di sudut bingkai */}
      <path
        d="M3 24V8C3 4.8 4.8 3 8 3H24"
        stroke="#856429"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M3 13C6.5 13 8.5 11 8.5 8.5C8.5 6.8 7.2 5.8 6 6.4C4.9 6.9 5 8.5 6.3 8.8"
        stroke="#856429"
        strokeWidth="1.05"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M13 3C13 6.5 11 8.5 8.5 8.5"
        stroke="#856429"
        strokeWidth="1.05"
        strokeLinecap="round"
        opacity="0.8"
      />
      <circle cx="11.5" cy="11.5" r="1" fill="#856429" opacity="0.75" />
    </svg>
  );
}

function TopBorderDiamond() {
  return (
    <svg
      viewBox="0 0 18 14"
      className="w-4 h-3 pointer-events-none select-none"
      fill="none"
      aria-hidden="true"
    >
      <path d="M9 1L12.2 7L9 13L5.8 7Z" fill="#856429" opacity="0.85" />
      <path d="M2 7H16" stroke="#856429" strokeWidth="1" strokeLinecap="round" opacity="0.75" />
    </svg>
  );
}

const SPARK_ITEMS = [
  { left: '16%', size: 4, dur: '2.1s', del: '0s', drift: '10px', color: '#FDBA74' },
  { left: '30%', size: 3, dur: '2.6s', del: '0.4s', drift: '-12px', color: '#F97316' },
  { left: '46%', size: 5, dur: '2.3s', del: '0.8s', drift: '8px', color: '#FEF08A' },
  { left: '62%', size: 3, dur: '2.5s', del: '0.2s', drift: '-9px', color: '#FB923C' },
  { left: '76%', size: 4, dur: '2.2s', del: '1.1s', drift: '14px', color: '#FDBA74' },
  { left: '86%', size: 3, dur: '2.7s', del: '0.6s', drift: '-10px', color: '#EF4444' },
];

const BUBBLE_ITEMS = [
  { left: '18%', size: 7, dur: '3.0s', del: '0s', drift: '-8px' },
  { left: '34%', size: 5, dur: '3.4s', del: '0.5s', drift: '10px' },
  { left: '52%', size: 8, dur: '2.9s', del: '1.0s', drift: '-6px' },
  { left: '68%', size: 6, dur: '3.5s', del: '0.3s', drift: '9px' },
  { left: '82%', size: 5, dur: '3.1s', del: '0.8s', drift: '-11px' },
];

const EMERALD_ITEMS = [
  { left: '15%', size: 4, dur: '2.8s', del: '0s', drift: '12px' },
  { left: '33%', size: 5, dur: '3.2s', del: '0.6s', drift: '-10px' },
  { left: '50%', size: 3, dur: '2.6s', del: '1.1s', drift: '8px' },
  { left: '70%', size: 5, dur: '3.1s', del: '0.3s', drift: '-9px' },
  { left: '84%', size: 4, dur: '2.9s', del: '0.9s', drift: '11px' },
];

const GOLD_SPARKLE_ITEMS = [
  { top: '24%', left: '18%', size: 4, dur: '2.4s', del: '0s', drift: '6px' },
  { top: '38%', left: '80%', size: 5, dur: '2.8s', del: '0.5s', drift: '-6px' },
  { top: '62%', left: '22%', size: 4, dur: '2.6s', del: '0.9s', drift: '8px' },
  { top: '72%', left: '76%', size: 5, dur: '2.5s', del: '0.3s', drift: '-8px' },
  { top: '18%', left: '56%', size: 3, dur: '3.0s', del: '1.2s', drift: '5px' },
];

function ClanElementParticles({ clanId }: { clanId: Clan['id'] }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden rounded-[4px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-[3]"
    >
      {clanId === 'solarix' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 100%, rgba(239, 68, 68, 0.34) 0%, rgba(249, 115, 22, 0.14) 45%, transparent 75%)',
            }}
          />
          {SPARK_ITEMS.map((item, idx) => (
            <span
              key={idx}
              className="absolute bottom-3 rounded-full animate-clan-spark"
              style={
                {
                  left: item.left,
                  width: `${item.size}px`,
                  height: `${item.size}px`,
                  backgroundColor: item.color,
                  boxShadow: `0 0 8px 2px ${item.color}`,
                  '--p-dur': item.dur,
                  '--p-del': item.del,
                  '--spark-x': item.drift,
                } as CSSProperties
              }
            />
          ))}
        </>
      )}

      {clanId === 'patronix' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 100%, rgba(59, 130, 246, 0.32) 0%, rgba(56, 189, 248, 0.14) 48%, transparent 75%)',
            }}
          />
          {BUBBLE_ITEMS.map((item, idx) => (
            <span
              key={idx}
              className="absolute bottom-3 rounded-full border border-[#93C5FD]/80 bg-[#60A5FA]/25 animate-clan-bubble"
              style={
                {
                  left: item.left,
                  width: `${item.size}px`,
                  height: `${item.size}px`,
                  boxShadow: '0 0 8px rgba(96, 165, 250, 0.6)',
                  '--p-dur': item.dur,
                  '--p-del': item.del,
                  '--bubble-x': item.drift,
                } as CSSProperties
              }
            />
          ))}
        </>
      )}

      {clanId === 'vyridian' && (
        <>
          <div
            className="absolute -inset-6 animate-clan-mist"
            style={{
              background:
                'radial-gradient(circle at 35% 78%, rgba(34, 197, 94, 0.28) 0%, transparent 55%), radial-gradient(circle at 72% 30%, rgba(74, 222, 128, 0.18) 0%, transparent 50%)',
            }}
          />
          {EMERALD_ITEMS.map((item, idx) => (
            <span
              key={idx}
              className="absolute bottom-3 rounded-full animate-clan-spark"
              style={
                {
                  left: item.left,
                  width: `${item.size}px`,
                  height: `${item.size}px`,
                  backgroundColor: '#86EFAC',
                  boxShadow: '0 0 9px 2px rgba(74, 222, 128, 0.85)',
                  '--p-dur': item.dur,
                  '--p-del': item.del,
                  '--spark-x': item.drift,
                } as CSSProperties
              }
            />
          ))}
        </>
      )}

      {clanId === 'levastra' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 35%, rgba(254, 240, 138, 0.28) 0%, rgba(212, 175, 55, 0.14) 50%, transparent 78%)',
            }}
          />
          <div
            className="absolute -inset-y-10 left-0 w-24 animate-clan-gold-sweep"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 251, 235, 0.45) 50%, transparent 100%)',
            }}
          />
          {GOLD_SPARKLE_ITEMS.map((item, idx) => (
            <span
              key={idx}
              className="absolute rounded-full animate-clan-spark"
              style={
                {
                  top: item.top,
                  left: item.left,
                  width: `${item.size}px`,
                  height: `${item.size}px`,
                  backgroundColor: '#FFFBEB',
                  boxShadow: '0 0 10px 2px rgba(253, 224, 71, 0.9)',
                  '--p-dur': item.dur,
                  '--p-del': item.del,
                  '--spark-x': item.drift,
                } as CSSProperties
              }
            />
          ))}
        </>
      )}
    </div>
  );
}

const BORDER_GLINT_GRADIENT =
  'conic-gradient(from 0deg, transparent 0deg, transparent 295deg, rgba(255,255,255,0.3) 322deg, rgba(255,255,255,0.95) 342deg, #ffffff 350deg, rgba(255,255,255,0.85) 356deg, transparent 360deg)';

export default function ClanCard({ clan, index = 0, isVisible = true }: ClanCardProps) {
  const [imageError, setImageError] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const noiseId = useId();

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

  const isLevastra = clan.id === 'levastra';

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
        className="group relative h-full flex flex-col rounded-lg p-[4px] shadow-md transition-transform duration-200 ease-out hover:-translate-y-1.5"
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

        {/* Isi Kartu Klan dengan Tekstur Perkamen/Brushed Metallic & Bingkai Ornamen */}
        <div
          className="relative z-10 flex-1 w-full flex flex-col items-center justify-between rounded-[4px] overflow-hidden p-6 sm:p-7"
          style={{
            background:
              'linear-gradient(145deg, #CFAF7E 0%, #C3A372 48%, #B28F5B 100%)',
          }}
        >
          {/* Tekstur SVG Noise Halus Perkamen */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full opacity-[0.06] mix-blend-multiply pointer-events-none z-[1]"
          >
            <filter id={noiseId}>
              <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter={`url(#${noiseId})`} />
          </svg>

          {/* Bingkai Garis Tipis Emas Bagian Dalam + Ornamen 4 Sudut & Berlian Tengah Atas */}
          <div
            aria-hidden="true"
            className="absolute inset-2.5 rounded-[2px] border border-[#856429]/55 pointer-events-none z-[2]"
          />
          <div
            aria-hidden="true"
            className="absolute top-[5px] left-1/2 -translate-x-1/2 pointer-events-none z-[2]"
          >
            <TopBorderDiamond />
          </div>
          <CornerFiligree className="absolute top-[7px] left-[7px] z-[2]" />
          <CornerFiligree className="absolute top-[7px] right-[7px] rotate-90 z-[2]" />
          <CornerFiligree className="absolute bottom-[7px] right-[7px] rotate-180 z-[2]" />
          <CornerFiligree className="absolute bottom-[7px] left-[7px] -rotate-90 z-[2]" />

          {/* Partikel Elemen Spesifik Klan saat Hover */}
          <ClanElementParticles clanId={clan.id} />

          {/* Floating Crest dengan Bayangan Halus */}
          <div className="relative z-[4] transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
            <div
              className="relative w-40 h-40 sm:w-48 sm:h-48 mx-auto my-2 flex items-center justify-center animate-clan-float"
              style={{
                filter: isLevastra
                  ? 'drop-shadow(0 5px 10px rgba(19, 27, 46, 0.36))'
                  : 'drop-shadow(0 4px 8px rgba(19, 27, 46, 0.24))',
              }}
            >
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
          <h3 className="relative z-[4] font-display text-xl sm:text-2xl text-[#131B2E] font-bold tracking-wider mt-4 mb-6 text-center">
            {clan.name}
          </h3>

          {/* Tombol Instagram di Tengah */}
          <div className="relative z-[4] w-full flex items-center justify-center mt-auto">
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
