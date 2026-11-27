import type { Metadata } from 'next';
import BestSupporterClient from '@/components/BestSupporterClient';

export const metadata: Metadata = {
  title: 'Best Supporter | PEKMA XII: Fortis Spectra',
  description:
    'Transparansi rekapitulasi kehadiran suporter keempat klan PEKMA XII: Solarix, Patronix, Vyridian, dan Levastra.',
};

export default function BestSupporterPage() {
  return <BestSupporterClient />;
}
