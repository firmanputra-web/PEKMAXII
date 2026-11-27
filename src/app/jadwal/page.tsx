import type { Metadata } from 'next';
import ScheduleClient from '@/components/ScheduleClient';

export const metadata: Metadata = {
  title: 'Jadwal & Hasil | PEKMA XII: Fortis Spectra',
  description:
    'Jadwal lengkap pertandingan, lokasi venue, dan hasil skor seluruh cabang lomba PEKMA XII: Fortis Spectra.',
};

export default function JadwalPage() {
  return <ScheduleClient />;
}
