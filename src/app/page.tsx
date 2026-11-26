import Hero from '@/components/Hero';
import Introduction from '@/components/Introduction';
import ClanSection from '@/components/ClanSection';
import CompetitionsTeaser from '@/components/CompetitionsTeaser';

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section dengan Lockup Tipografi & Countdown Timer */}
      <Hero />

      {/* 2. Seksi Pengenalan PEKMA XII & 4 Kartu Nilai Utama */}
      <Introduction />

      {/* 3. Profil 4 Klan (Solarix, Patronix, Vyridian, Levastra) Setara */}
      <ClanSection />

      {/* 4. Seksi Pintasan 3 Pilar Cabang Lomba */}
      <CompetitionsTeaser />
    </>
  );
}
