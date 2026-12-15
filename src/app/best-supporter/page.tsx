import type { Metadata } from 'next';
import BestSupporterClient from '@/components/BestSupporterClient';
import PagePatternBackdrop from '@/components/PagePatternBackdrop';

export const metadata: Metadata = {
  title: 'Attendance | PEKMA XII: Aeterna Fati Tentatio',
  description:
    'Transparansi rekapitulasi kehadiran keempat klan PEKMA XII: Solarix, Patronix, Vyridian, dan Levastra.',
};

export default function BestSupporterPage() {
  return (
    <PagePatternBackdrop>
      <BestSupporterClient />
    </PagePatternBackdrop>
  );
}
