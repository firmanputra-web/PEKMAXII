'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Clan } from '@/data/clans';

interface ClanCardProps {
  clan: Clan;
}

// Fallback Emblem SVGs yang rapi & tematik
function FallbackEmblem({ clanId, color }: { clanId: Clan['id']; color: string }) {
  if (clanId === 'solarix') {
    // Phoenix / Sayap Api
    return (
      <svg className="w-12 h-12" style={{ color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
      </svg>
    );
  }
  if (clanId === 'patronix') {
    // Roh Air / Gelombang Mistis
    return (
      <svg className="w-12 h-12" style={{ color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    );
  }
  if (clanId === 'vyridian') {
    // Ular / Penjaga Tanah
    return (
      <svg className="w-12 h-12" style={{ color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582" />
      </svg>
    );
  }
  // Levastra: Singa / Petir
  return (
    <svg className="w-12 h-12" style={{ color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  );
}

export default function ClanCard({ clan }: ClanCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article
      className="relative flex flex-col justify-between rounded-sm p-5 sm:p-6 transition-all duration-300 group academic-frame"
      style={{
        borderTop: `3px solid ${clan.secondaryColor}`,
        borderColor: '#444D56',
      }}
    >
      <div>
        {/* Emblem & Elemen Badge Kecil */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className="text-[11px] font-display uppercase tracking-widest px-2.5 py-0.5 rounded-sm border"
            style={{
              backgroundColor: `${clan.primaryColor}33`,
              borderColor: `${clan.secondaryColor}66`,
              color: clan.secondaryColor,
            }}
          >
            {clan.prodiCode}
          </span>
          <span className="text-xs text-[#9AA7B7] font-body flex items-center gap-1">
            <span className="text-[#E7ECF3] font-medium">{clan.emblem}</span>
            <span>•</span>
            <span className="text-[#C3A372]">{clan.element}</span>
          </span>
        </div>

        {/* Gambar Logo Klan dengan Fallback SVG */}
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 mx-auto my-3 flex items-center justify-center rounded-full p-2 bg-[#131B2E]/70 border border-[#444D56]/60 group-hover:border-[#C3A372]/50 transition-colors">
          {!imageError ? (
            <Image
              src={clan.logoUrl}
              alt={`Emblem resmi klan ${clan.name}`}
              fill
              sizes="(max-width: 640px) 112px, 128px"
              className="object-contain p-2"
              onError={() => setImageError(true)}
              priority={false}
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-2">
              <FallbackEmblem clanId={clan.id} color={clan.secondaryColor} />
              <span className="text-[10px] uppercase font-display text-[#9AA7B7] mt-1">
                {clan.emblem}
              </span>
            </div>
          )}
        </div>

        {/* Nama Klan & Program Studi */}
        <div className="text-center mt-3 mb-4">
          <h3 className="font-display text-xl sm:text-2xl text-[#E7ECF3] font-bold tracking-wider">
            {clan.name}
          </h3>
          <p className="text-sm text-[#9AA7B7] font-body mt-0.5">
            {clan.prodiFullName}
          </p>
        </div>
      </div>

      {/* Identitas Warna Klan */}
      <div className="pt-3 border-t border-[#444D56]/50 mt-2">
        <div className="flex items-center justify-between text-xs font-body text-[#9AA7B7]">
          <span>Identitas Warna:</span>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span
                className="w-3.5 h-3.5 rounded-full border border-black/40 shadow-sm"
                style={{ backgroundColor: clan.primaryColor }}
                title={`Warna Primer: ${clan.primaryColor}`}
              />
              <span
                className="w-3.5 h-3.5 rounded-full border border-black/40 shadow-sm"
                style={{ backgroundColor: clan.secondaryColor }}
                title={`Warna Sekunder: ${clan.secondaryColor}`}
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
