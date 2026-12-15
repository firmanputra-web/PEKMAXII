import { Suspense } from 'react';
import type { Metadata } from 'next';
import CompetitionsClient from '@/components/CompetitionsClient';
import PagePatternBackdrop from '@/components/PagePatternBackdrop';

export const metadata: Metadata = {
  title: 'Cabang Lomba | PEKMA XII: Aeterna Fati Tentatio',
  description:
    'Daftar lengkap 24 mata lomba PEKMA XII: Aeterna Fati Tentatio pada bidang Akademik, Olahraga, dan Seni.',
};

export default function LombaPage() {
  return (
    <PagePatternBackdrop>
      <Suspense
        fallback={
          <div className="py-20 px-4 text-center font-body text-[#9AA7B7] text-lg">
            Memuat daftar cabang lomba...
          </div>
        }
      >
        <CompetitionsClient />
      </Suspense>
    </PagePatternBackdrop>
  );
}
