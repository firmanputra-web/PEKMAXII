'use client';

import { useEffect, useId, useRef } from 'react';
import { CLANS_DATA } from '@/data/clans';
import { useInView } from '@/hooks/useInView';
import ClanCard from './ClanCard';

function CompassStarOrnament({ side }: { side: 'left' | 'right' }) {
  const gradId = useId();
  const isRight = side === 'right';

  return (
    <svg
      viewBox="0 0 72 48"
      className="w-11 h-7 sm:w-14 sm:h-9 shrink-0 pointer-events-none select-none"
      style={{ filter: 'drop-shadow(0 0 8px rgba(212, 175, 55, 0.55))' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="72" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F6E0A6" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#856429" />
        </linearGradient>
      </defs>

      <g transform={isRight ? 'translate(72, 0) scale(-1, 1)' : undefined}>
        {/* Garis filigree tipis memanjang ke sisi luar */}
        <line
          x1="4"
          y1="24"
          x2="26"
          y2="24"
          stroke={`url(#${gradId})`}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M10 19 Q18 24 10 29"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.7"
        />
        <circle cx="4" cy="24" r="1.4" fill="#F6E0A6" />
        <path d="M18 21.5 L20.5 24 L18 26.5 L15.5 24 Z" fill={`url(#${gradId})`} opacity="0.85" />

        {/* Cincin halus di sekitar bintang */}
        <circle
          cx="44"
          cy="24"
          r="11.5"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="0.85"
          strokeDasharray="2 3"
          opacity="0.7"
        />

        {/* Bintang empat sudut (4-point compass/sparkle star) */}
        <path
          d="M44 5 L47.2 20.8 L63 24 L47.2 27.2 L44 43 L40.8 27.2 L25 24 L40.8 20.8 Z"
          fill={`url(#${gradId})`}
        />
        {/* Sinar diagonal kecil */}
        <path
          d="M44 13 L45.4 22.6 L55 24 L45.4 25.4 L44 35 L42.6 25.4 L33 24 L42.6 22.6 Z"
          fill="#FFFBEB"
          opacity="0.75"
        />
        <circle cx="44" cy="24" r="2" fill="#FFFBEB" />
      </g>
    </svg>
  );
}

function AstrolabeBackdrop() {
  return (
    <div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] sm:w-[340px] sm:h-[340px] pointer-events-none select-none z-0 opacity-[0.07]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 320"
        className="w-full h-full animate-astrolabe-spin"
        fill="none"
      >
        <g stroke="#D4AF37" strokeWidth="1">
          {/* Lingkaran konsentris luar & dalam */}
          <circle cx="160" cy="160" r="152" strokeDasharray="4 6" />
          <circle cx="160" cy="160" r="140" />
          <circle cx="160" cy="160" r="118" strokeDasharray="2 5" />
          <circle cx="160" cy="160" r="94" />
          <circle cx="160" cy="160" r="54" strokeDasharray="3 4" />
          <circle cx="160" cy="160" r="22" />

          {/* Oktagram & geometri rune di tengah */}
          <rect x="94" y="94" width="132" height="132" />
          <rect x="94" y="94" width="132" height="132" transform="rotate(45 160 160)" />

          {/* Garis sumbu & 12 pembagian astronomi */}
          {Array.from({ length: 12 }).map((_, idx) => {
            const angle = idx * 30;
            return (
              <g key={idx} transform={`rotate(${angle} 160 160)`}>
                <line x1="160" y1="8" x2="160" y2="20" />
                <line x1="160" y1="66" x2="160" y2="106" opacity="0.65" />
                <circle cx="160" cy="140" r="2.2" fill="#D4AF37" />
              </g>
            );
          })}

          {/* Lingkaran orbit kecil eksentrik khas astrolabe */}
          <circle cx="160" cy="134" r="68" opacity="0.7" />
          <circle cx="160" cy="186" r="42" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
}

interface DustParticle {
  x: number;
  y: number;
  r: number;
  vy: number;
  phase: number;
  amp: number;
  alpha: number;
}

function ClanAmbientDust() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let particles: DustParticle[] = [];
    let rafId = 0;

    const initParticles = () => {
      const isMobile = width < 640;
      const count = isMobile ? 14 : 28;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.9 + Math.random() * 1.4,
        vy: 0.16 + Math.random() * 0.28,
        phase: Math.random() * Math.PI * 2,
        amp: 0.15 + Math.random() * 0.25,
        alpha: 0.18 + Math.random() * 0.36,
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    resize();

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!prefersReduced) {
          p.y -= p.vy;
          p.x += Math.sin(time * 0.0008 + p.phase) * p.amp;
          if (p.y < -8) {
            p.y = height + 8;
            p.x = Math.random() * width;
          }
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;
        }

        const twinkle = prefersReduced
          ? p.alpha
          : p.alpha * (0.65 + 0.35 * Math.sin(time * 0.0018 + p.phase));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 224, 166, ${twinkle.toFixed(3)})`;
        ctx.shadowColor = 'rgba(212, 175, 55, 0.75)';
        ctx.shadowBlur = 6;
        ctx.fill();
      }
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    if (prefersReduced) {
      drawFrame(0);
    } else {
      rafId = window.requestAnimationFrame(drawFrame);
    }

    const observer =
      typeof ResizeObserver !== 'undefined' && canvas.parentElement
        ? new ResizeObserver(() => resize())
        : null;
    if (observer && canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}

export default function ClanSection() {
  const { ref: gridRef, isInView } = useInView<HTMLDivElement>(0.12);

  return (
    <section
      id="klan"
      aria-labelledby="heading-klan"
      className="relative overflow-hidden scroll-mt-20 py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      {/* Partikel Debu Emas Melayang di Latar Belakang */}
      <ClanAmbientDust />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="relative max-w-3xl mx-auto text-center mb-12 sm:mb-16 py-4">
          {/* Lingkaran Astrolabe Berputar di Belakang Judul */}
          <AstrolabeBackdrop />

          <span className="relative z-10 text-[15px] uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
            ~Four Forces, One Light~
          </span>
          <h2
            id="heading-klan"
            className="relative z-10 font-display text-[36px] sm:text-[51px] text-[#E7ECF3] font-bold tracking-wide inline-flex items-center justify-center gap-2 sm:gap-4"
            style={{
              textShadow: '0 0 4px rgba(246, 224, 166, 0.75), 0 0 12px rgba(195, 163, 114, 0.5)',
            }}
          >
            <CompassStarOrnament side="left" />
            <span>THE CLANS</span>
            <CompassStarOrnament side="right" />
          </h2>
        </div>

        {/* Grid 4 Klan Setara dengan Staggered Entrance: 1 kolom di HP, 2 kolom di Tablet, 4 kolom di Desktop */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {CLANS_DATA.map((clan, index) => (
            <ClanCard key={clan.id} clan={clan} index={index} isVisible={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
