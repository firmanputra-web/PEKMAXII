'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { PEKMA_LOGO_SRC, SHOW_PEKMA_LOGO } from '@/config/branding';

export default function SplashScreen() {
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isVisible, setIsVisible] = useState(SHOW_PEKMA_LOGO);

  useEffect(() => {
    if (!SHOW_PEKMA_LOGO) return;

    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 3500);

    const removeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 4000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!SHOW_PEKMA_LOGO || !isVisible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#131B2E] transition-opacity duration-500 ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center px-4 text-center">
        <div className="relative w-36 h-36 sm:w-44 sm:h-44">
          <div className="relative w-full h-full animate-splash-reveal">
            <Image
              src={PEKMA_LOGO_SRC}
              alt="Logo PEKMA XII"
              fill
              sizes="(max-width: 640px) 144px, 176px"
              className="object-contain"
              priority
            />
          </div>
        </div>
        <p className="mt-5 font-display text-[21px] sm:text-[33px] md:text-[45px] text-[#E7ECF3] tracking-[0.16em] font-semibold animate-splash-reveal">
          AETERNA FATI TENTATIO
        </p>
      </div>
    </div>
  );
}
