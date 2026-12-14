'use client';

import { useState } from 'react';
import Image from 'next/image';

interface PhilosophyElement {
  number: number;
  label: string;
  imageSrc: string;
  description: string;
}

const PHILOSOPHY_ELEMENTS: PhilosophyElement[] = [
  {
    number: 1,
    label: 'HURUF P',
    imageSrc: '/images/philosophy/logo-pekma.png',
    description:
      'Logo PEKMA XII mempresentasikan perjalanan mahasiswa dalam menempa karakter, menghadapi tantangan, dan mempersiapkan diri menghadapi ketidakpastian masa depan. Setiap elemennya mencerminkan filosofi Aeterna Fati Tentatio.',
  },
  {
    number: 2,
    label: 'KASTIL',
    imageSrc: '/images/philosophy/kastil.png',
    description:
      'Kastil melambangkan ruang pembelajaran dan penempaan karakter. Sebagaimana akademi sihir menjadi tempat mengasah kemampuan, PEKMA XII menjadi wadah bagi mahasiswa untuk mengembangkan potensi dan membangun ketangguhan melalui berbagai tantangan.',
  },
  {
    number: 3,
    label: 'GOLDEN SNITCH',
    imageSrc: '/images/philosophy/golden-snitch.png',
    description:
      'Golden Snitch melambangkan tantangan, peluang, dan pencapaian. Pergerakannya yang sulit diprediksi mencerminkan ketidakpastian masa depan, sementara usaha untuk meraihnya menggambarkan ketangkasan, strategi, dan ketekunan dalam menghadapi ujian.',
  },
  {
    number: 4,
    label: 'EMPAT WARNA',
    imageSrc: '/images/philosophy/ujung-sapu.png',
    description:
      'Empat warna melambangkan keberagaman karakter dan potensi empat klan PEKMA XII. Perpaduannya dalam satu sapu mencerminkan berbagai kekuatan yang menjalani satu perjalanan penempaan bersama.',
  },
  {
    number: 5,
    label: 'MAKNA KESELURUHAN',
    imageSrc: '/images/philosophy/logo-pekma.png',
    description:
      'Logo PEKMA XII menggambarkan perjalanan dari pembelajaran menuju pencapaian melalui keberanian menghadapi ketidakpastian. Seluruh elemennya mencerminkan Aeterna Fati Tentatio: masa depan mungkin tidak dapat diprediksi, tetapi setiap tantangan menjadi kesempatan untuk menempa karakter, membangun ketangguhan, dan mempersiapkan diri menghadapinya.',
  },
];

const UNIQUE_ELEMENT_SRCS = [
  '/images/philosophy/logo-pekma.png',
  '/images/philosophy/kastil.png',
  '/images/philosophy/golden-snitch.png',
  '/images/philosophy/ujung-sapu.png',
];

function FlowingGoldenWaveDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto my-5 w-64 sm:w-80 h-7 pointer-events-none select-none"
    >
      <svg
        viewBox="0 0 320 26"
        className="w-full h-full"
        fill="none"
        style={{ filter: 'drop-shadow(0 0 6px rgba(250, 204, 21, 0.85))' }}
      >
        {/* Titik awal di kiri */}
        <circle cx="10" cy="13" r="3.2" fill="#FDE047" />

        {/* Garis gelombang sinus tetap dengan celah/kekosongan mengalir dari kiri ke kanan */}
        <path
          d="M 20 13 Q 33.75 4 47.5 13 T 75 13 T 102.5 13 T 130 13 T 157.5 13 T 185 13 T 212.5 13 T 240 13 T 267.5 13 T 295 13"
          pathLength={300}
          stroke="#FACC15"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="38 22"
          className="animate-intro-wave"
        />

        {/* Ujung kanan */}
        <path d="M312 13 L298 7.5 L301 13 L298 18.5 Z" fill="#FDE047" />
        <circle cx="304.5" cy="13" r="1.2" fill="#131B2E" />
      </svg>
    </div>
  );
}

export default function Introduction() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [baseSrc, setBaseSrc] = useState(PHILOSOPHY_ELEMENTS[0].imageSrc);
  const [transitionId, setTransitionId] = useState(0);

  const currentElement = PHILOSOPHY_ELEMENTS[activeIndex];
  const isSameSrcMorph = transitionId > 0 && baseSrc === currentElement.imageSrc;

  // Pecah deskripsi menjadi potongan ~3 huruf per unit agar kilauan cahaya selebar ±3 huruf
  const wordChunks = currentElement.description.split(' ').map((word) => word.match(/.{1,3}/g) || [word]);
  const totalChunks = wordChunks.reduce((sum, parts) => sum + parts.length, 0);
  let runningChunkIdx = 0;

  const handleSelectElement = (idx: number) => {
    if (idx === activeIndex) return;
    setBaseSrc(PHILOSOPHY_ELEMENTS[activeIndex].imageSrc);
    setActiveIndex(idx);
    setTransitionId((prev) => prev + 1);
  };

  return (
    <section
      id="pengenalan"
      aria-labelledby="heading-pengenalan"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Header Seksi Pengenalan */}
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-[15px] uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
          Tentang PEKMA XII
        </span>
        <h2
          id="heading-pengenalan"
          className="font-display text-[30px] sm:text-[40px] text-[#E7ECF3] font-bold tracking-wide leading-tight flex flex-col items-center"
          style={{
            textShadow: '0 0 4px rgba(246, 224, 166, 0.75), 0 0 12px rgba(195, 163, 114, 0.5)',
          }}
        >
          <span>PEKMA XII</span>
          <span>&amp;</span>
          <span>Logo Philosophy</span>
        </h2>

        {/* Efek Garis Bergelombang Emas dengan Kekosongan Mengalir Kiri ke Kanan */}
        <FlowingGoldenWaveDivider />

        {/* Bingkai Kotak Filosofi PEKMA XII dengan Garis Tepi Tebal & Kilauan Cahaya Putih Searah Jarum Jam */}
        <div className="relative mt-6 rounded-2xl p-[5px] shadow-[0_0_18px_rgba(133,100,41,0.35)]">
          {/* Pendaran Kilauan Cahaya Putih Tipis di Sekitar Tepi Kotak */}
          <div
            className="absolute -inset-[3px] rounded-[19px] overflow-hidden blur-[4px] opacity-65 pointer-events-none z-0"
            aria-hidden="true"
          >
            <div
              className="absolute left-1/2 top-1/2 w-[240%] aspect-square animate-border-glint"
              style={{
                animationDuration: '7s',
                background:
                  'conic-gradient(from 0deg, transparent 0deg, transparent 308deg, rgba(255,255,255,0.22) 332deg, rgba(255,255,255,0.92) 348deg, rgba(255,255,255,0.55) 355deg, transparent 360deg)',
              }}
            />
          </div>

          {/* Garis Tepi Emas Gelap (#856429) + Kilauan Cahaya Putih Bergerak Searah Jarum Jam */}
          <div
            className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none z-[1]"
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-[#856429]" />
            <div
              className="absolute left-1/2 top-1/2 w-[240%] aspect-square animate-border-glint"
              style={{
                animationDuration: '7s',
                background:
                  'conic-gradient(from 0deg, transparent 0deg, transparent 308deg, rgba(255,255,255,0.22) 332deg, rgba(255,255,255,0.92) 348deg, rgba(255,255,255,0.55) 355deg, transparent 360deg)',
              }}
            />
          </div>

          {/* Isi Kotak Filosofi */}
          <div className="relative z-10 rounded-[11px] bg-[#98A4BC] p-6 sm:p-10">
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
              {/* Kolom Kiri: Gambar Elemen Logo Sejajar & Tombol Bulat 1–5 */}
              <div className="flex flex-col items-center shrink-0">
                <div className="relative w-56 sm:w-64 md:w-[270px] aspect-[819/1024]">
                  {/* Preload gambar elemen dengan sizes identik agar transisi warna instan */}
                  {UNIQUE_ELEMENT_SRCS.map((src) => (
                    <Image
                      key={`preload-${src}`}
                      src={src}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 224px, (max-width: 768px) 256px, 270px"
                      className="object-contain opacity-0 pointer-events-none"
                      aria-hidden="true"
                    />
                  ))}
                  {/* Lapisan dasar memudar keluar agar gambar aktif tampil tajam tanpa bayangan ganda */}
                  {transitionId > 0 && (
                    <Image
                      key={`base-${transitionId}`}
                      src={baseSrc}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 224px, (max-width: 768px) 256px, 270px"
                      className={`object-contain pointer-events-none animate-philosophy-base-fade ${
                        isSameSrcMorph ? 'grayscale' : ''
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  {/* Lapisan aktif memunculkan warna elemen terpilih secara perlahan dan halus */}
                  <Image
                    key={transitionId}
                    src={currentElement.imageSrc}
                    alt={`Elemen Logo PEKMA XII: ${currentElement.label}`}
                    fill
                    sizes="(max-width: 640px) 224px, (max-width: 768px) 256px, 270px"
                    className={`object-contain relative z-10 ${
                      transitionId > 0 ? 'animate-philosophy-morph' : ''
                    }`}
                  />
                </div>

                {/* Label Elemen Aktif: dinaikkan mendekati gambar, ukuran/ketebalan/warna persis "PEKMA XII" */}
                <span className="-mt-12 sm:-mt-14 relative z-20 font-display font-semibold text-[22px] sm:text-[24px] tracking-wider text-[#856429] uppercase">
                  {currentElement.label}
                </span>

                {/* Tombol Bulat Pilihan Elemen 1, 2, 3, 4, 5 dengan Efek Cahaya Dalam saat Aktif */}
                <div
                  role="group"
                  aria-label="Pilih Elemen Logo PEKMA XII"
                  className="relative z-20 mt-3 flex items-center justify-center gap-2.5"
                >
                  {PHILOSOPHY_ELEMENTS.map((el, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={el.number}
                        type="button"
                        onClick={() => handleSelectElement(idx)}
                        aria-label={`Elemen ${el.number}: ${el.label}`}
                        aria-pressed={isActive}
                        className={`w-9 h-9 rounded-full font-display text-sm font-bold transition-all duration-300 flex items-center justify-center cursor-pointer active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#131B2E] ${
                          isActive
                            ? 'text-[#F6E0A6] border-2 border-[#856429] scale-105'
                            : 'bg-[#131B2E]/15 text-[#131B2E] border border-[#856429]/70 hover:bg-[#131B2E]/30'
                        }`}
                        style={
                          isActive
                            ? {
                                background:
                                  'radial-gradient(circle at 50% 35%, rgba(246, 224, 166, 0.28) 0%, rgba(133, 100, 41, 0.18) 48%, #131B2E 85%)',
                                boxShadow:
                                  'inset 0 0 10px rgba(246, 224, 166, 0.45), inset 0 1px 4px rgba(255, 251, 235, 0.35), 0 0 10px rgba(133, 100, 41, 0.4)',
                                textShadow: '0 0 6px rgba(246, 224, 166, 0.65)',
                              }
                            : undefined
                        }
                      >
                        {el.number}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div key={activeIndex} className="relative flex-1 animate-page-enter">
                <p className="text-center text-[#131B2E] font-body text-[19px] sm:text-[21px] leading-relaxed">
                  {wordChunks.map((chunks, wordIdx) => (
                    <span key={wordIdx}>
                      <span className="inline-block whitespace-nowrap">
                        {chunks.map((chunk, chunkSubIdx) => {
                          const chunkOrder = runningChunkIdx++;
                          const delaySec = ((chunkOrder / Math.max(1, totalChunks)) * 13).toFixed(2);
                          return (
                            <span key={chunkSubIdx} className="relative inline-block">
                              <span>{chunk}</span>
                              <span
                                aria-hidden="true"
                                className="absolute inset-0 text-white opacity-0 animate-philosophy-text-shimmer pointer-events-none select-none"
                                style={{
                                  textShadow: '0 0 6px rgba(255, 255, 255, 0.85)',
                                  animationDelay: `${delaySec}s`,
                                }}
                              >
                                {chunk}
                              </span>
                            </span>
                          );
                        })}
                      </span>
                      {wordIdx < wordChunks.length - 1 ? ' ' : ''}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            <p
              className="mt-8 text-center font-display font-bold text-base sm:text-xl uppercase tracking-[0.2em] text-[#856429]"
              style={{
                textShadow: '0 0 2px rgba(246, 224, 166, 0.35)',
              }}
            >
              &ldquo;FORGED IN TRIALS, BOUND FOR ETERNITY&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
