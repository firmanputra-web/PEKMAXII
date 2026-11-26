import ClanSection from '@/components/ClanSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Profil 4 Klan | PEKMA XII: Fortis Spectra',
  description: 'Profil empat klan resmi PEKMA XII: Solarix, Patronix, Vyridian, dan Levastra.',
};

export default function ClanPage() {
  return (
    <div className="pt-8">
      <ClanSection />
    </div>
  );
}
