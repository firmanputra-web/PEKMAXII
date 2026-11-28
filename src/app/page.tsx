import Hero from '@/components/Hero';
import Introduction from '@/components/Introduction';
import ClanSection from '@/components/ClanSection';
import FaqClient from '@/components/FaqClient';

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section dengan Lockup Tipografi & Countdown Timer */}
      <Hero />

      {/* 2. Seksi Pengenalan PEKMA XII */}
      <Introduction />

      {/* 3. Profil 4 Klan */}
      <ClanSection />

      {/* 4. FAQ & Narahubung */}
      <FaqClient />
    </>
  );
}
