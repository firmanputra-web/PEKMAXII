export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Aturan Penonton' | 'Lokasi Venue' | 'Informasi Umum';
}

export interface ContactChannel {
  id: string;
  label: string;
  handle: string;
  description: string;
  href: string;
  type: 'whatsapp' | 'instagram';
}

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Aturan Penonton',
    question: 'Apa saja tata tertib bagi suporter dan penonton di area venue?',
    answer:
      'Seluruh penonton wajib menjaga ketertiban, kebersihan venue, dan sportivitas selama acara berlangsung. Dilarang membawa senjata tajam, minuman keras, rokok/vape di dalam ruangan, maupun melontarkan ujaran provokatif kepada kontingen klan lain.',
  },
  {
    id: 'faq-2',
    category: 'Aturan Penonton',
    question: 'Bagaimana mekanisme pencatatan kehadiran Best Supporter?',
    answer:
      'Kehadiran suporter dicatat oleh panitia pada setiap sesi pertandingan di titik registrasi suporter masing-masing venue menggunakan KTM atau presensi resmi klan. Rekapitulasi harian dan persentase dapat dipantau secara transparan di halaman Best Supporter.',
  },
  {
    id: 'faq-3',
    category: 'Lokasi Venue',
    question: 'Di mana saja lokasi utama pelaksanaan cabang Akademik, Olahraga, dan Seni?',
    answer:
      'Cabang Akademik umumnya berlangsung di Gedung G (Aula Utama), Gedung B, dan Student Center. Cabang Olahraga dipusatkan di GOR, Lapangan Hijau, Lapangan Basket/Voli, dan Stadion PKN STAN. Sementara Cabang Seni diselenggarakan di Panggung Utama, Gedung G, dan Galeri Student Center.',
  },
  {
    id: 'faq-4',
    category: 'Lokasi Venue',
    question: 'Apakah penonton diperbolehkan masuk ke semua venue tanpa tiket?',
    answer:
      'Ya, seluruh rangkaian pertandingan PEKMA XII terbuka dan gratis bagi sivitas akademika PKN STAN dengan menunjukkan kartu identitas mahasiswa (KTM). Untuk venue indoor berkapasitas terbatas seperti Gedung G, akses masuk mengikuti ketersediaan kursi.',
  },
  {
    id: 'faq-5',
    category: 'Informasi Umum',
    question: 'Bagaimana jika jadwal pertandingan mengalami penyesuaian karena cuaca atau teknis?',
    answer:
      'Setiap perubahan jadwal akibat faktor cuaca atau kendala teknis akan diumumkan sesegera mungkin melalui halaman Jadwal di portal ini serta kanal resmi Instagram dan koordinator masing-masing klan.',
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'wa-panitia',
    label: 'WhatsApp Narahubung Panitia',
    handle: 'Segera Hadir (Nomor Resmi Belum Ditautkan)',
    description: 'Layanan informasi jadwal, venue, dan koordinasi suporter (08.00 – 20.00 WIB).',
    href: '',
    type: 'whatsapp',
  },
  {
    id: 'ig-panitia',
    label: 'Instagram Resmi PEKMA XII',
    handle: '@pekma.pknstan',
    description: 'Pembaruan dokumentasi harian, pengumuman mendadak, dan sorotan pertandingan.',
    href: 'https://instagram.com/pekma.pknstan',
    type: 'instagram',
  },
];
