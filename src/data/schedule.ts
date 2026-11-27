import { Clan } from './clans';
import { MainCategory } from './competitions';

export type ScheduleStatus = 'Akan Datang' | 'Berlangsung' | 'Selesai';

export interface ScheduleItem {
  id: string;
  date: string;
  time: string;
  category: MainCategory;
  competitionName: string;
  clans: Clan['id'][];
  venue: string;
  statusOrScore: string;
  statusType: ScheduleStatus;
}

export const SCHEDULE_DATA: ScheduleItem[] = [
  {
    id: 'sch-01',
    date: '12 Desember 2026',
    time: '09.00 – 11.30 WIB',
    category: 'akademik',
    competitionName: 'Voice of Vision (VoV) — Babak Penyisihan',
    clans: ['solarix', 'patronix'],
    venue: 'Gedung G (Aula Utama) PKN STAN',
    statusOrScore: 'Selesai • Solarix (86.5) vs Patronix (84.0)',
    statusType: 'Selesai',
  },
  {
    id: 'sch-02',
    date: '12 Desember 2026',
    time: '15.30 – 17.00 WIB',
    category: 'olahraga',
    competitionName: 'Mini Soccer — Laga Pembuka',
    clans: ['vyridian', 'levastra'],
    venue: 'Lapangan Hijau PKN STAN',
    statusOrScore: 'Berlangsung • Skor Sementara 1 - 1',
    statusType: 'Berlangsung',
  },
  {
    id: 'sch-03',
    date: '13 Desember 2026',
    time: '10.00 – 12.00 WIB',
    category: 'olahraga',
    competitionName: 'Futsal — Babak Grup',
    clans: ['solarix', 'vyridian'],
    venue: 'GOR Futsal PKN STAN',
    statusOrScore: 'Akan Datang',
    statusType: 'Akan Datang',
  },
  {
    id: 'sch-04',
    date: '14 Desember 2026',
    time: '16.00 – 18.00 WIB',
    category: 'olahraga',
    competitionName: 'Basket Putra — Semifinal',
    clans: ['patronix', 'levastra'],
    venue: 'Lapangan Basket Outdoor PKN STAN',
    statusOrScore: 'Akan Datang',
    statusType: 'Akan Datang',
  },
  {
    id: 'sch-05',
    date: '16 Desember 2026',
    time: '15.00 – 18.30 WIB',
    category: 'seni',
    competitionName: 'Vocalitera Fiesta — Final',
    clans: ['solarix', 'patronix', 'vyridian', 'levastra'],
    venue: 'Gedung G (Aula Utama) PKN STAN',
    statusOrScore: 'Akan Datang (Seluruh Klan)',
    statusType: 'Akan Datang',
  },
];
