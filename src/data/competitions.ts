export type MainCategory = 'akademik' | 'olahraga' | 'seni';

export type SubCategory =
  | 'General'
  | 'Creative'
  | 'Bola Besar'
  | 'Bola Kecil'
  | 'Seni Musik'
  | 'Seni Pertunjukan'
  | 'Seni Visual';

export interface Competition {
  id: string;
  name: string;
  mainCategory: MainCategory;
  subCategory: SubCategory;
  shortDesc: string;
  dateTime: string;
  venue: string;
  guidebookUrl: string;
  bracketStatus: string;
}

export const MAIN_TABS: { id: MainCategory; label: string; subtitle: string }[] = [
  { id: 'akademik', label: 'Akademik', subtitle: '5 Mata Lomba' },
  { id: 'olahraga', label: 'Olahraga', subtitle: '11 Mata Lomba' },
  { id: 'seni', label: 'Seni', subtitle: '9 Mata Lomba' },
];

export const SUB_FILTERS: Record<MainCategory, SubCategory[]> = {
  akademik: ['General', 'Creative'],
  olahraga: ['Bola Besar', 'Bola Kecil'],
  seni: ['Seni Musik', 'Seni Pertunjukan', 'Seni Visual'],
};

export const COMPETITIONS_DATA: Competition[] = [
  // ======================== AKADEMIK (5) ========================
  {
    id: 'vov',
    name: 'Voice of Vision (VoV)',
    mainCategory: 'akademik',
    subCategory: 'General',
    shortDesc:
      'Kompetisi orasi dan debat intelektual yang menguji ketajaman argumen, penguasaan isu kebijakan publik, serta kecakapan retorika mahasiswa.',
    dateTime: 'Sabtu, 12 Desember 2026 • 09.00 – 15.00 WIB',
    venue: 'Gedung G (Aula Utama) PKN STAN',
    guidebookUrl: '#guidebook-vov',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'innovation-ideas',
    name: 'Innovation & Growth in New Ideas',
    mainCategory: 'akademik',
    subCategory: 'General',
    shortDesc:
      'Kompetisi pengembangan ide kreatif dan solusi inovatif yang berfokus pada pemecahan masalah nyata serta pertumbuhan gagasan berkelanjutan.',
    dateTime: 'Minggu, 13 Desember 2026 • 08.30 – 14.30 WIB',
    venue: 'Ruang Rapat Gedung B PKN STAN',
    guidebookUrl: '#guidebook-innovation-ideas',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'ignite',
    name: 'Technology & Entrepreneurship (IGNITE)',
    mainCategory: 'akademik',
    subCategory: 'General',
    shortDesc:
      'Ajang gagasan bisnis dan inovasi teknologi terapan yang menantang setiap klan merancang solusi kreatif bernilai ekonomi dan sosial.',
    dateTime: 'Minggu, 13 Desember 2026 • 08.30 – 14.30 WIB',
    venue: 'Ruang Rapat Gedung B PKN STAN',
    guidebookUrl: '#guidebook-ignite',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'beyond-horizon',
    name: 'Beyond Horizon',
    mainCategory: 'akademik',
    subCategory: 'Creative',
    shortDesc:
      'Lomba karya tulis ilmiah dan esai visioner untuk membedah tantangan keuangan negara masa depan dengan pendekatan multidisiplin.',
    dateTime: 'Senin, 14 Desember 2026 • 13.00 – 17.00 WIB',
    venue: 'Perpustakaan Pusat PKN STAN',
    guidebookUrl: '#guidebook-beyond-horizon',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'brainwave',
    name: 'Brainwave',
    mainCategory: 'akademik',
    subCategory: 'Creative',
    shortDesc:
      'Cerdas cermat lintas bidang yang mengadu kecepatan berpikir, ketepatan analisis, serta wawasan kebangsaan dan fiskal antarklan.',
    dateTime: 'Selasa, 15 Desember 2026 • 09.00 – 13.00 WIB',
    venue: 'Student Center PKN STAN',
    guidebookUrl: '#guidebook-brainwave',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },

  // ======================== OLAHRAGA (11) ========================
  // Bola Besar (6)
  {
    id: 'mini-soccer',
    name: 'Mini Soccer',
    mainCategory: 'olahraga',
    subCategory: 'Bola Besar',
    shortDesc:
      'Pertandingan sepak bola lapangan mini 7v7 yang memadukan taktik cepat, kerja sama tim, dan daya juang tinggi di lapangan terbuka.',
    dateTime: 'Sabtu, 12 Desember 2026 • 15.30 – 20.00 WIB',
    venue: 'Lapangan Hijau PKN STAN',
    guidebookUrl: '#guidebook-mini-soccer',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'futsal',
    name: 'Futsal',
    mainCategory: 'olahraga',
    subCategory: 'Bola Besar',
    shortDesc:
      'Duel intensitas tinggi dalam arena futsal yang menuntut kelincahan transisi, akurasi umpan, dan kekompakan antarlini.',
    dateTime: 'Minggu, 13 Desember 2026 • 08.00 – 17.00 WIB',
    venue: 'GOR Futsal PKN STAN',
    guidebookUrl: '#guidebook-futsal',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'basket',
    name: 'Basket',
    mainCategory: 'olahraga',
    subCategory: 'Bola Besar',
    shortDesc:
      'Kompetisi bola basket 5v5 putra dan putri dengan tensi pertandingan yang cepat, strategis, dan penuh sportivitas.',
    dateTime: 'Senin, 14 Desember 2026 • 16.00 – 21.00 WIB',
    venue: 'Lapangan Basket Outdoor PKN STAN',
    guidebookUrl: '#guidebook-basket',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'voli',
    name: 'Voli',
    mainCategory: 'olahraga',
    subCategory: 'Bola Besar',
    shortDesc:
      'Pertarungan bola voli beregu yang mengandalkan ketepatan servis, pertahanan rapat, dan smash tajam di atas net.',
    dateTime: 'Selasa, 15 Desember 2026 • 15.30 – 20.30 WIB',
    venue: 'Lapangan Voli PKN STAN',
    guidebookUrl: '#guidebook-voli',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'esport',
    name: 'Esport',
    mainCategory: 'olahraga',
    subCategory: 'Bola Besar',
    shortDesc:
      'Arena strategi digital yang mempertemukan tim terbaik dari empat klan dalam koordinasi taktis dan refleks kompetitif.',
    dateTime: 'Rabu, 16 Desember 2026 • 13.00 – 21.00 WIB',
    venue: 'Student Center PKN STAN (Zona Digital)',
    guidebookUrl: '#guidebook-esport',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'local-pentathlon',
    name: 'Local Pentathlon',
    mainCategory: 'olahraga',
    subCategory: 'Bola Besar',
    shortDesc:
      'Rangkaian cabang ketangkasan tradisional dan estafet beregu yang menguji kekompakan, kecepatan, serta kecerdikan kontingen.',
    dateTime: 'Kamis, 17 Desember 2026 • 08.00 – 12.00 WIB',
    venue: 'Lapangan Upacara PKN STAN',
    guidebookUrl: '#guidebook-local-pentathlon',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },

  // Bola Kecil (5)
  {
    id: 'catur',
    name: 'Catur',
    mainCategory: 'olahraga',
    subCategory: 'Bola Kecil',
    shortDesc:
      'Pertarungan strategi papan hitam-putih dalam format catur cepat yang menguji kesabaran, kalkulasi langkah, dan ketenangan mental.',
    dateTime: 'Sabtu, 12 Desember 2026 • 10.00 – 16.00 WIB',
    venue: 'Lobby Gedung M PKN STAN',
    guidebookUrl: '#guidebook-catur',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'badminton',
    name: 'Badminton',
    mainCategory: 'olahraga',
    subCategory: 'Bola Kecil',
    shortDesc:
      'Turnamen bulu tangkis nomor tunggal dan ganda dengan reli cepat, ketahanan stamina, dan penempatan shuttlecock presisi.',
    dateTime: 'Minggu, 13 Desember 2026 • 08.00 – 18.00 WIB',
    venue: 'GOR Bulu Tangkis PKN STAN',
    guidebookUrl: '#guidebook-badminton',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'tenis-lapangan',
    name: 'Tenis Lapangan',
    mainCategory: 'olahraga',
    subCategory: 'Bola Kecil',
    shortDesc:
      'Laga tenis lapangan yang menuntut konsistensi pukulan groundstroke, kelincahan footwork, dan fokus di setiap set.',
    dateTime: 'Senin, 14 Desember 2026 • 07.00 – 11.30 WIB',
    venue: 'Lapangan Tenis PKN STAN',
    guidebookUrl: '#guidebook-tenis-lapangan',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'tenis-meja',
    name: 'Tenis Meja',
    mainCategory: 'olahraga',
    subCategory: 'Bola Kecil',
    shortDesc:
      'Kompetisi pingpong berkecepatan tinggi yang mengandalkan refleks, variasi spin, dan kontrol bola di meja pertandingan.',
    dateTime: 'Selasa, 15 Desember 2026 • 13.00 – 18.00 WIB',
    venue: 'Aula Serbaguna Gedung C PKN STAN',
    guidebookUrl: '#guidebook-tenis-meja',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'atletik',
    name: 'Atletik',
    mainCategory: 'olahraga',
    subCategory: 'Bola Kecil',
    shortDesc:
      'Perlombaan nomor lintasan dan lompat yang mengukur kecepatan murni, daya ledak otot, dan ketahanan fisik para atlet klan.',
    dateTime: 'Kamis, 17 Desember 2026 • 06.30 – 10.30 WIB',
    venue: 'Lintasan Lari Stadion PKN STAN',
    guidebookUrl: '#guidebook-atletik',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },

  // ======================== SENI (9) ========================
  // Seni Musik (3)
  {
    id: 'soundwave-jam',
    name: 'Soundwave Jam',
    mainCategory: 'seni',
    subCategory: 'Seni Musik',
    shortDesc:
      'Pentas band dan ansambel musik modern yang membawakan aransemen kreatif dengan harmoni instrumen dan energi panggung yang memikat.',
    dateTime: 'Jumat, 18 Desember 2026 • 18.30 – 21.30 WIB',
    venue: 'Panggung Utama Lapangan PKN STAN',
    guidebookUrl: '#guidebook-soundwave-jam',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'vocalitera-fiesta',
    name: 'Vocalitera Fiesta',
    mainCategory: 'seni',
    subCategory: 'Seni Musik',
    shortDesc:
      'Kompetisi olah vokal solo dan grup yang menonjolkan teknik bernyanyi, penghayatan lirik, serta dinamika harmonisasi suara.',
    dateTime: 'Rabu, 16 Desember 2026 • 15.00 – 18.30 WIB',
    venue: 'Gedung G (Aula Utama) PKN STAN',
    guidebookUrl: '#guidebook-vocalitera-fiesta',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'music-cover',
    name: 'Music Cover',
    mainCategory: 'seni',
    subCategory: 'Seni Musik',
    shortDesc:
      'Lomba aransemen ulang karya musik secara audio-visual yang memadukan karakter musikal masing-masing klan dengan sentuhan orisinal.',
    dateTime: 'Pengumpulan Karya: 14 Desember 2026 • 23.59 WIB',
    venue: 'Kurasi Digital & Penayangan Student Center',
    guidebookUrl: '#guidebook-music-cover',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },

  // Seni Pertunjukan (3)
  {
    id: 'fusion-dance',
    name: 'Fusion Dance',
    mainCategory: 'seni',
    subCategory: 'Seni Pertunjukan',
    shortDesc:
      'Koreografi tari kolaboratif yang memadukan unsur gerak tradisional Nusantara dengan gaya tari kontemporer yang dinamis.',
    dateTime: 'Jumat, 18 Desember 2026 • 15.30 – 18.00 WIB',
    venue: 'Panggung Utama Lapangan PKN STAN',
    guidebookUrl: '#guidebook-fusion-dance',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'flashmob',
    name: 'Flashmob',
    mainCategory: 'seni',
    subCategory: 'Seni Pertunjukan',
    shortDesc:
      'Pertunjukan gerak massal serempak yang menampilkan kekompakan koreografi, semangat klan, dan daya tarik visual di ruang terbuka.',
    dateTime: 'Sabtu, 19 Desember 2026 • 16.00 – 17.30 WIB',
    venue: 'Plaza Utama PKN STAN',
    guidebookUrl: '#guidebook-flashmob',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'talecraft',
    name: 'Talecraft',
    mainCategory: 'seni',
    subCategory: 'Seni Pertunjukan',
    shortDesc:
      'Panggung seni peran, monolog, dan teaterikal yang merangkai narasi dramatis bertema keberanian, persahabatan, dan cahaya persatuan.',
    dateTime: 'Kamis, 17 Desember 2026 • 18.30 – 21.30 WIB',
    venue: 'Gedung G (Aula Utama) PKN STAN',
    guidebookUrl: '#guidebook-talecraft',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },

  // Seni Visual (3)
  {
    id: 'short-movie',
    name: 'Short Movie',
    mainCategory: 'seni',
    subCategory: 'Seni Visual',
    shortDesc:
      'Kompetisi film pendek fiksi maupun dokumenter yang menguji kepiawaian penyutradaraan, sinematografi, dan kekuatan pesan cerita.',
    dateTime: 'Screening: Jumat, 18 Desember 2026 • 13.00 – 15.00 WIB',
    venue: 'Gedung G (Aula Utama) PKN STAN',
    guidebookUrl: '#guidebook-short-movie',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'ior',
    name: 'Insignia of The Realm (IOR)',
    mainCategory: 'seni',
    subCategory: 'Seni Visual',
    shortDesc:
      'Lomba desain grafis dan ilustrasi emblem tematik Magical Academia yang merepresentasikan identitas visual dan filosofi Fortis Spectra.',
    dateTime: 'Pameran Karya: 15 – 19 Desember 2026 • 09.00 – 17.00 WIB',
    venue: 'Galeri Terbuka Student Center PKN STAN',
    guidebookUrl: '#guidebook-ior',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'pic-pop-post',
    name: 'Pic, Pop, and Post',
    mainCategory: 'seni',
    subCategory: 'Seni Visual',
    shortDesc:
      'Kompetisi fotografi dan konten kreatif media sosial untuk mengabadikan momen terbaik, emosi lapangan, dan atmosfer PEKMA XII.',
    dateTime: 'Pengumpulan Karya: 18 Desember 2026 • 20.00 WIB',
    venue: 'Area Kampus PKN STAN & Kanal Resmi',
    guidebookUrl: '#guidebook-pic-pop-post',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
];
