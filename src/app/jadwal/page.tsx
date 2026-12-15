import type { Metadata } from 'next';
import ScheduleClient from '@/components/ScheduleClient';
import PagePatternBackdrop from '@/components/PagePatternBackdrop';

export const metadata: Metadata = {
  title: 'Jadwal & Hasil | PEKMA XII: Aeterna Fati Tentatio',
  description:
    'Jadwal lengkap pertandingan, lokasi venue, dan hasil skor seluruh cabang lomba PEKMA XII: Aeterna Fati Tentatio.',
};

export default function JadwalPage() {
  return (
    <PagePatternBackdrop>
      <ScheduleClient />
    </PagePatternBackdrop>
  );
}
