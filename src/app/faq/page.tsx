import type { Metadata } from 'next';
import FaqClient from '@/components/FaqClient';

export const metadata: Metadata = {
  title: 'FAQ & Narahubung | PEKMA XII: Fortis Spectra',
  description:
    'Pertanyaan umum seputar aturan penonton, lokasi venue, serta narahubung resmi panitia PEKMA XII: Fortis Spectra.',
};

export default function FaqPage() {
  return <FaqClient />;
}
