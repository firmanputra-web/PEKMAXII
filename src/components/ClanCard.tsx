'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Clan } from '@/data/clans';

interface ClanCardProps {
  clan: Clan;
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
  return (
    <svg
      className="w-4 h-4 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.8"
      stroke="currentColor"
      aria-hidden="true"
    >
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.25" cy="6.75" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function ClanCard({ clan }: ClanCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="flex flex-col items-center justify-between rounded-lg bg-[#C3A372] border-2 border-white p-6 sm:p-7 shadow-md transition-transform duration-300 hover:-translate-y-1">
      {/* Logo Klan */}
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

      {/* Nama Klan */}
      <h3 className="font-display text-xl sm:text-2xl text-[#131B2E] font-bold tracking-wider mt-4 mb-6 text-center">
        {clan.name}
      </h3>

      {/* Tombol Instagram & Enter The Nexus */}
      <div className="w-full flex items-center gap-2.5 mt-auto">
        <button
          type="button"
          aria-label={`Instagram ${clan.name}`}
          className="w-10 h-10 shrink-0 rounded-md bg-[#131B2E] text-[#C3A372] hover:bg-[#0B101D] flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#131B2E] cursor-pointer"
        >
          <InstagramIcon />
        </button>
        <button
          type="button"
          className="flex-1 h-10 px-3 rounded-md bg-[#131B2E] text-[#C3A372] hover:bg-[#0B101D] flex items-center justify-center font-display text-xs font-bold tracking-wider uppercase transition-colors focus:outline-none focus:ring-2 focus:ring-[#131B2E] cursor-pointer"
        >
          Explore The Aether
        </button>
      </div>
    </article>
  );
}
