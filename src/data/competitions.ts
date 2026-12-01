export type MainCategory = 'akademik' | 'olahraga' | 'seni';

export type SubCategory =
  | 'General'
  | 'Creative'
  | 'Bola Besar'
  | 'Bola Kecil'
  | 'Seni Musik'
  | 'Seni Pertunjukan'
  | 'Seni Visual';

export interface HandbookOption {
  label: string;
  url: string;
}

export interface Competition {
  id: string;
  name: string;
  mainCategory: MainCategory;
  subCategory: SubCategory;
  shortDesc: string;
  dateTime: string;
  venue: string;
  guidebookUrl: string;
  handbookOptions?: HandbookOption[];
  bracketStatus: string;
}

export const MAIN_TABS: { id: MainCategory; label: string; subtitle: string }[] = [
  { id: 'akademik', label: 'Akademik', subtitle: '4 Mata Lomba' },
  { id: 'olahraga', label: 'Olahraga', subtitle: '11 Mata Lomba' },
  { id: 'seni', label: 'Seni', subtitle: '9 Mata Lomba' },
];

export const SUB_FILTERS: Record<MainCategory, SubCategory[]> = {
  akademik: ['General', 'Creative'],
  olahraga: ['Bola Besar', 'Bola Kecil'],
  seni: ['Seni Musik', 'Seni Pertunjukan', 'Seni Visual'],
};

export const COMPETITIONS_DATA: Competition[] = [
  // ======================== AKADEMIK (4) ========================
  {
    id: 'vov',
    name: 'Voice of Vision (VoV)',
    mainCategory: 'akademik',
    subCategory: 'General',
    shortDesc:
      'Adu gagasan dan ketajaman argumen kebijakan publik melalui karya esai, video kreatif, presentasi, hingga babak debat tiga sisi.',
    dateTime: 'Sabtu, 12 Desember 2026 • 09.00 – 15.00 WIB',
    venue: 'Gedung G (Aula Utama) PKN STAN',
    guidebookUrl: 'https://drive.google.com/file/d/1vtmQbuMh5Vl8sPvIaKp85D4oWr2Deqaf/view?usp=drive_link',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'ignite',
    name: 'Innovation & Growth in New Ideas, Technology & Entrepreneurship (IGNITE)',
    mainCategory: 'akademik',
    subCategory: 'General',
    shortDesc:
      'Ajang pembuktian inovasi usaha melalui penyusunan rencana bisnis, pitch deck, dan presentasi interaktif penuh tantangan krisis mendadak',
    dateTime: 'Minggu, 13 Desember 2026 • 08.30 – 14.30 WIB',
    venue: 'Ruang Rapat Gedung B PKN STAN',
    guidebookUrl: 'https://drive.google.com/file/d/1ueHkXGQ0JXn85M-_0zyPFMFl5-9ycrjn/view?usp=drive_link',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'beyond-horizon',
    name: 'Beyond Horizon',
    mainCategory: 'akademik',
    subCategory: 'Creative',
    shortDesc:
      'Eksplorasi wawasan sejarah dan sains lewat rangkaian permainan trivia interaktif yang menguji strategi serta ketangkasan berpikir klan',
    dateTime: 'Senin, 14 Desember 2026 • 13.00 – 17.00 WIB',
    venue: 'Perpustakaan Pusat PKN STAN',
    guidebookUrl: 'https://drive.google.com/file/d/1mObgaCfxlcH6qfRcDwrLWT3AISVigFvh/view?usp=drive_link',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'brainwave',
    name: 'Brainwave',
    mainCategory: 'akademik',
    subCategory: 'Creative',
    shortDesc:
      'Pertarungan cerdas cermat dan analisis keuangan negara yang menguji penguasaan regulasi fiskal serta strategi pengelolaan sumber daya',
    dateTime: 'Selasa, 15 Desember 2026 • 09.00 – 13.00 WIB',
    venue: 'Student Center PKN STAN',
    guidebookUrl: 'https://drive.google.com/file/d/16Ydspp0rqchiHJOItp_4Ma3M00EydSO-/view?usp=drive_link',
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
      'Turnamen mini soccer antarklan bersistem gugur yang mempertemukan dua tim per klan dengan adaptasi peraturan resmi FIFA',
    dateTime: 'Sabtu, 12 Desember 2026 • 15.30 – 20.00 WIB',
    venue: 'Lapangan Hijau PKN STAN',
    guidebookUrl: 'https://drive.google.com/drive/folders/1qfgjYpwKNzLl0g_abZJXYD7nE_nDX_NM?usp=drive_link',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'futsal',
    name: 'Futsal',
    mainCategory: 'olahraga',
    subCategory: 'Bola Besar',
    shortDesc:
      'Turnamen futsal antarklan berstandar FIFA yang mempertemukan dua tim per klan melalui fase penyisihan grup hingga babak gugur',
    dateTime: 'Minggu, 13 Desember 2026 • 08.00 – 17.00 WIB',
    venue: 'GOR Futsal PKN STAN',
    guidebookUrl: 'https://drive.google.com/drive/folders/14-4q6d2OOQymaBvtQknUlWDjvkyp8qfP?usp=drive_link',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'basket',
    name: 'Basket',
    mainCategory: 'olahraga',
    subCategory: 'Bola Besar',
    shortDesc:
      'Laga basket bersistem gugur antarklan dengan format 5x5 untuk kategori putra serta 3x3 untuk kategori putri',
    dateTime: 'Senin, 14 Desember 2026 • 16.00 – 21.00 WIB',
    venue: 'Lapangan Basket Outdoor PKN STAN',
    guidebookUrl: 'https://drive.google.com/drive/folders/1yBWZUi-nNeBDCeUc4AIYuKZELPvO4yHY?usp=drive_link',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'voli',
    name: 'Voli',
    mainCategory: 'olahraga',
    subCategory: 'Bola Besar',
    shortDesc:
      'Pertandingan voli antarklan kategori putra dan putri yang mengusung sistem gugur dengan format permainan Best of Three',
    dateTime: 'Selasa, 15 Desember 2026 • 15.30 – 20.30 WIB',
    venue: 'Lapangan Voli PKN STAN',
    guidebookUrl: 'https://drive.google.com/drive/folders/1ikPPjMdMF5YEsGnU1sNWqivl_cfg3hsl?usp=drive_link',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'esport',
    name: 'Esport',
    mainCategory: 'olahraga',
    subCategory: 'Bola Besar',
    shortDesc:
      'Ajang esport antarklan cabang FIFA dan Mobile Legends yang mempertandingkan kategori individu, co-op, hingga beregu',
    dateTime: 'Rabu, 16 Desember 2026 • 13.00 – 21.00 WIB',
    venue: 'Student Center PKN STAN (Zona Digital)',
    guidebookUrl: '#guidebook-esport',
    handbookOptions: [
      {
        label: 'FIFA',
        url: 'https://drive.google.com/drive/folders/19C4mzxVbWG0_hV64018KRVIytTA23b1K?usp=drive_link',
      },
      {
        label: 'Mobile Legends',
        url: 'https://drive.google.com/drive/folders/1bP4GPZX1MQnaHeRiOLY8-OtGBazwT8XA?usp=drive_link',
      },
    ],
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'local-pentathlon',
    name: 'Local Pentathlon',
    mainCategory: 'olahraga',
    subCategory: 'Bola Besar',
    shortDesc:
      'Lima permainan ketangkasan tim campuran antarklan yang menguji kekompakan mulai dari babak penyisihan hingga final',
    dateTime: 'Kamis, 17 Desember 2026 • 08.00 – 12.00 WIB',
    venue: 'Lapangan Upacara PKN STAN',
    guidebookUrl: 'https://drive.google.com/drive/folders/13OX9KNZNd3ViH9bdR27uppmIWiqRgjRP?usp=drive_link',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },

  // Bola Kecil (5)
  {
    id: 'catur',
    name: 'Catur',
    mainCategory: 'olahraga',
    subCategory: 'Bola Kecil',
    shortDesc:
      'Turnamen catur antarklan kategori perorangan Swiss 5 babak dan beregu campuran round robin yang menguji taktik serta konsentrasi',
    dateTime: 'Sabtu, 12 Desember 2026 • 10.00 – 16.00 WIB',
    venue: 'Lobby Gedung M PKN STAN',
    guidebookUrl: 'https://drive.google.com/drive/folders/1gJ5ldvrE-I1lqvTcsYuJvQE8D6CpDTc5?usp=drive_link',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'badminton',
    name: 'Badminton',
    mainCategory: 'olahraga',
    subCategory: 'Bola Kecil',
    shortDesc:
      'Kejuaraan badminton beregu campuran berformat Sudirman Cup yang mempertandingkan lima partai penuh dari fase grup hingga babak gugur',
    dateTime: 'Minggu, 13 Desember 2026 • 08.00 – 18.00 WIB',
    venue: 'GOR Bulu Tangkis PKN STAN',
    guidebookUrl: 'https://drive.google.com/drive/folders/1uEqNgqxE0NBcF_pwG6jQ8UYmQTgh2nyT?usp=drive_link',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'tenis-lapangan',
    name: 'Tenis Lapangan',
    mainCategory: 'olahraga',
    subCategory: 'Bola Kecil',
    shortDesc:
      'Turnamen tenis lapangan antarklan bersistem gugur yang mempertandingkan kategori ganda putra, ganda putri, dan ganda campuran',
    dateTime: 'Senin, 14 Desember 2026 • 07.00 – 11.30 WIB',
    venue: 'Lapangan Tenis PKN STAN',
    guidebookUrl: 'https://drive.google.com/drive/folders/1nQqvDgCeMrp6VKqZH-9Z9_gIGjvKEdeQ?usp=drive_link',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'tenis-meja',
    name: 'Tenis Meja',
    mainCategory: 'olahraga',
    subCategory: 'Bola Kecil',
    shortDesc:
      'Duel tenis meja beregu antarklan berformat best of five yang mempertandingkan ganda putra, ganda putri, serta ganda campuran',
    dateTime: 'Selasa, 15 Desember 2026 • 13.00 – 18.00 WIB',
    venue: 'Aula Serbaguna Gedung C PKN STAN',
    guidebookUrl: 'https://drive.google.com/drive/folders/1i16XCM3zSd-xxLDoPjsffkd-r12EdgXs?usp=drive_link',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'atletik',
    name: 'Atletik',
    mainCategory: 'olahraga',
    subCategory: 'Bola Kecil',
    shortDesc:
      'Perlombaan lari estafet antarklan kategori putra, putri, dan campuran yang menguji kecepatan tim berdasarkan catatan waktu tercepat',
    dateTime: 'Kamis, 17 Desember 2026 • 06.30 – 10.30 WIB',
    venue: 'Lintasan Lari Stadion PKN STAN',
    guidebookUrl: 'https://drive.google.com/drive/folders/1AI96BzBnp0ngFVju4LwU4BFgYIdxxl5J?usp=drive_link',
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
      'Panggung musikalitas dan kreativitas band antarklan lewat penampilan live membawakan lagu pilihan',
    dateTime: 'Jumat, 18 Desember 2026 • 18.30 – 21.30 WIB',
    venue: 'Panggung Utama Lapangan PKN STAN',
    guidebookUrl: 'https://drive.google.com/file/d/1eX3P0THQnkdu5HLNRW0p5v1ypSh3fECS/view?usp=drive_link',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'vocalitera-fiesta',
    name: 'Vocalitera Fiesta',
    mainCategory: 'seni',
    subCategory: 'Seni Musik',
    shortDesc:
      'Harmonisasi vokal grup antarklan yang memadukan keindahan nada dan puisi',
    dateTime: 'Rabu, 16 Desember 2026 • 15.00 – 18.30 WIB',
    venue: 'Gedung G (Aula Utama) PKN STAN',
    guidebookUrl: 'https://drive.google.com/file/d/1xPLqw2yIcLYnBRXGetEt8rf6R9yX1DDL/view?usp=drive_link',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
  {
    id: 'music-cover',
    name: 'Music Cover',
    mainCategory: 'seni',
    subCategory: 'Seni Musik',
    shortDesc:
      'Ajang kreativitas cover lagu solo online berformat one-take tanpa edit audio yang ditayangkan di media sosial',
    dateTime: 'Pengumpulan Karya: 14 Desember 2026 • 23.59 WIB',
    venue: 'Kurasi Digital & Penayangan Student Center',
    guidebookUrl: 'https://drive.google.com/file/d/1aQPEyrdxCc61fpHhX6ARW3Q0_tpkpGut/view?usp=drive_link',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },

  // Seni Pertunjukan (3)
  {
    id: 'fusion-dance',
    name: 'Fusion Dance',
    mainCategory: 'seni',
    subCategory: 'Seni Pertunjukan',
    shortDesc:
      'Pentas modern dance antarklan yang memadukan ragam genre tari dalam koreografi bernuansa sihir bertema Mystic Alchemy',
    dateTime: 'Jumat, 18 Desember 2026 • 15.30 – 18.00 WIB',
    venue: 'Panggung Utama Lapangan PKN STAN',
    guidebookUrl: 'https://drive.google.com/file/d/1Emy4AwAVDzFlM-3OecL8kAQBwplo2zz5/view?usp=drive_link',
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
    guidebookUrl: 'https://drive.google.com/file/d/1JdeBWoyQG4jHBQqeGXQZ8Ig8NJ7WeLYT/view?usp=drive_link',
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
    guidebookUrl: 'https://drive.google.com/file/d/1HR0ZLfnWkOB8wMfyAMJ76b29VtUQsM8d/view?usp=drive_link',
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
    guidebookUrl: 'https://drive.google.com/file/d/1wouvBTqC0RxeiqeJU9iIjegvumStqrXa/view?usp=drive_link',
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
    guidebookUrl: 'https://drive.google.com/file/d/1qrbJalKLIsOLAY0revlvurFcF80BMV_Z/view?usp=drive_link',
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
    guidebookUrl: 'https://drive.google.com/file/d/1lkLKWXvVqRkHUKWM4YDfpemjQF815Ke2/view?usp=drive_link',
    bracketStatus: 'Bagan pertandingan akan segera diperbarui',
  },
];
