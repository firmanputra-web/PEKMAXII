import type { ReactNode } from 'react';

interface PagePatternBackdropProps {
  children: ReactNode;
}

export default function PagePatternBackdrop({ children }: PagePatternBackdropProps) {
  return (
    <div className="relative w-full min-h-[calc(100vh-4rem)] overflow-hidden">
      {/* Latar Pola Khusus Halaman Competition, Schedule, dan Attendance */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: "url('/images/subpage-bg.jpg')",
          backgroundRepeat: 'repeat',
          backgroundPosition: 'top center',
          backgroundSize: '820px auto',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[1] bg-gradient-to-b from-[#131B2E]/30 via-[#131B2E]/15 to-[#131B2E]/45"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
