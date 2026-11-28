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
  // Jadwal resmi akan diisi menjelang hari pelaksanaan kegiatan
];
