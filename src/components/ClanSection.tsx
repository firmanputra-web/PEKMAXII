'use client';

import { useId } from 'react';
import { CLANS_DATA } from '@/data/clans';
import { useInView } from '@/hooks/useInView';
import ClanCard from './ClanCard';

function AnimatedTargetEmblem({ side }: { side: 'left' | 'right' }) {
  const rimId = useId();
  const isRight = side === 'right';

  return (
    <svg
      viewBox="0 0 64 64"
      className="w-9 h-9 sm:w-12 sm:h-12 shrink-0 overflow-visible"
      style={{ filter: 'drop-shadow(0 0 8px rgba(246, 224, 166, 0.45))' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={rimId} x1="10" y1="12" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F6E0A6" />
          <stop offset="50%" stopColor="#C3A372" />
          <stop offset="100%" stopColor="#856429" />
        </linearGradient>
      </defs>

      <g transform={isRight ? 'translate(64, 0) scale(-1, 1)' : undefined}>
        {/* Papan Target dengan Efek Getar Saat Tertancap */}
        <g className="animate-target-impact">
          <circle cx="32" cy="34" r="22.5" fill={`url(#${rimId})`} />
          <circle cx="32" cy="34" r="19.5" fill="#B91C1C" />
          <circle cx="32" cy="34" r="14" fill="#F5EFE2" />
          <circle cx="32" cy="34" r="8.8" fill="#DC2626" />
          <circle cx="32" cy="34" r="4.2" fill="#F6E0A6" stroke="#856429" strokeWidth="0.9" />
        </g>

        {/* Kilatan Ring Saat Anak Panah Menancap */}
        <circle
          cx="32"
          cy="34"
          r="6"
          fill="none"
          stroke="#F6E0A6"
          strokeWidth="2"
          className="animate-target-ripple"
        />

        {/* Anak Panah Meluncur & Menancap di Tengah Papan */}
        <g className="animate-arrow-strike">
          {/* Bayangan halus anak panah */}
          <line
            x1="10"
            y1="14"
            x2="31.5"
            y2="35.5"
            stroke="rgba(19, 27, 46, 0.45)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Bulu ekor panah (fletching) */}
          <path d="M12 14L6 13L10 18L15 17Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="0.8" />
          <path d="M14 12L13 6L18 10L17 15Z" fill="#F6E0A6" stroke="#856429" strokeWidth="0.8" />
          {/* Batang anak panah */}
          <line
            x1="10.5"
            y1="12.5"
            x2="30.5"
            y2="32.5"
            stroke="#5C2E0E"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <line
            x1="10.5"
            y1="12.5"
            x2="30.5"
            y2="32.5"
            stroke="#FDE68A"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Mata panah menancap tepat di bullseye */}
          <path d="M32 34L26.5 31.8L29.2 29.2L31.8 26.5Z" fill="#E7ECF3" stroke="#131B2E" strokeWidth="0.8" />
          <circle cx="32" cy="34" r="1.4" fill="#131B2E" />
        </g>
      </g>
    </svg>
  );
}

export default function ClanSection() {
  const { ref: gridRef, isInView } = useInView<HTMLDivElement>(0.12);

  return (
    <section
      id="klan"
      aria-labelledby="heading-klan"
      className="scroll-mt-20 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
        <span className="text-[15px] uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
          ~Four Forces, One Light~
        </span>
        <h2
          id="heading-klan"
          className="font-display text-[39px] sm:text-[51px] text-[#E7ECF3] font-bold tracking-wide inline-flex items-center justify-center gap-2.5 sm:gap-4"
          style={{
            textShadow: '0 0 4px rgba(246, 224, 166, 0.75), 0 0 12px rgba(195, 163, 114, 0.5)',
          }}
        >
          <AnimatedTargetEmblem side="left" />
          <span>THE CLANS</span>
          <AnimatedTargetEmblem side="right" />
        </h2>
      </div>

      {/* Grid 4 Klan Setara dengan Staggered Entrance: 1 kolom di HP, 2 kolom di Tablet, 4 kolom di Desktop */}
      <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {CLANS_DATA.map((clan, index) => (
          <ClanCard key={clan.id} clan={clan} index={index} isVisible={isInView} />
        ))}
      </div>
    </section>
  );
}
