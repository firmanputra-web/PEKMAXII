'use client';

import { useEffect, useRef, type ReactNode } from 'react';

interface PagePatternBackdropProps {
  children: ReactNode;
}

export default function PagePatternBackdrop({ children }: PagePatternBackdropProps) {
  const patternRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      if (!patternRef.current) return;
      const offset = Math.min(180, window.scrollY * 0.12);
      patternRef.current.style.transform = `translate3d(0, ${-offset}px, 0)`;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="relative w-full min-h-[calc(100vh-4rem)]">
      {/* Latar Pola Tetap dengan Subtle Parallax Khusus Halaman Competition, Schedule, dan Attendance */}
      <div
        ref={patternRef}
        aria-hidden="true"
        className="fixed inset-x-0 -top-12 -bottom-56 pointer-events-none z-0 will-change-transform"
        style={{
          backgroundImage: "url('/images/subpage-bg.jpg')",
          backgroundRepeat: 'repeat',
          backgroundPosition: 'top center',
          backgroundSize: '820px auto',
        }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[1] bg-gradient-to-b from-[#131B2E]/30 via-[#131B2E]/15 to-[#131B2E]/45"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
