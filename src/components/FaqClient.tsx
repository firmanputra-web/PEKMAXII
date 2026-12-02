'use client';

import type { CSSProperties } from 'react';
import Image from 'next/image';
import { CONTACT_CHANNELS } from '@/data/faq';
import { useInView } from '@/hooks/useInView';

const WHATSAPP_CONTACTS = [
  { name: 'Awan', href: 'https://wa.me/6281540946579' },
  { name: 'Willman', href: 'https://wa.me/6282273898389' },
] as const;

interface ArcaneMote {
  top: string;
  left: string;
  size: number;
  kind: 'sparkle' | 'dot';
  color: string;
  duration: string;
  delay: string;
}

const NARAHUBUNG_MOTES: ArcaneMote[] = [
  { top: '12%', left: '8%', size: 11, kind: 'sparkle', color: '#F6E0A6', duration: '4.6s', delay: '0s' },
  { top: '20%', left: '91%', size: 12, kind: 'sparkle', color: '#F6E0A6', duration: '5.0s', delay: '0.8s' },
  { top: '15%', left: '24%', size: 5, kind: 'dot', color: '#93C5FD', duration: '4.1s', delay: '0.4s' },
  { top: '18%', left: '76%', size: 5, kind: 'dot', color: '#F6E0A6', duration: '4.4s', delay: '1.2s' },
  { top: '42%', left: '5%', size: 6, kind: 'dot', color: '#C3A372', duration: '3.9s', delay: '0.7s' },
  { top: '46%', left: '94%', size: 6, kind: 'dot', color: '#93C5FD', duration: '4.8s', delay: '1.5s' },
  { top: '64%', left: '10%', size: 10, kind: 'sparkle', color: '#93C5FD', duration: '5.2s', delay: '0.3s' },
  { top: '68%', left: '89%', size: 11, kind: 'sparkle', color: '#C3A372', duration: '4.5s', delay: '1.1s' },
  { top: '84%', left: '18%', size: 5, kind: 'dot', color: '#F6E0A6', duration: '4.0s', delay: '1.4s' },
  { top: '86%', left: '82%', size: 5, kind: 'dot', color: '#93C5FD', duration: '4.7s', delay: '0.6s' },
  { top: '32%', left: '50%', size: 9, kind: 'sparkle', color: '#F6E0A6', duration: '5.4s', delay: '0.9s' },
  { top: '80%', left: '52%', size: 10, kind: 'sparkle', color: '#C3A372', duration: '4.9s', delay: '0.2s' },
];

function PhoneIcon() {
  return (
    <svg
      className="w-4 h-4 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.75"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      className="w-4 h-4 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.75"
      stroke="currentColor"
      aria-hidden="true"
    >
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.25" cy="6.75" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function FaqClient() {
  const { ref: cardsRef, isInView } = useInView<HTMLDivElement>(0.15);

  return (
    <section
      id="faq"
      aria-labelledby="heading-narahubung"
      className="relative overflow-hidden scroll-mt-20 py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Latar Motif Magical Academia Khusus Seksi Narahubung */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <Image
          src="/images/narahubung-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-85 animate-narahubung-drift"
        />
        {/* Efek Cahaya Ambient yang Bergerak Halus di Atas Motif */}
        <div
          className="absolute -inset-1/4 animate-narahubung-glow"
          style={{
            background:
              'radial-gradient(circle at 30% 40%, rgba(195, 163, 114, 0.22) 0%, transparent 45%), radial-gradient(circle at 72% 60%, rgba(76, 145, 186, 0.24) 0%, transparent 48%)',
          }}
        />
        {/* Transisi Gradasi Atas & Bawah agar Menyatu dengan Seksi Sekitarnya */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#131B2E] via-[#131B2E]/25 to-[#131B2E]" />
      </div>

      {/* Partikel Kilauan Cahaya Halus di Sekitar Motif */}
      <div className="absolute inset-0 pointer-events-none z-[5] overflow-hidden" aria-hidden="true">
        {NARAHUBUNG_MOTES.map((mote, idx) => (
          <span
            key={idx}
            className="absolute animate-star-twinkle"
            style={
              {
                top: mote.top,
                left: mote.left,
                '--star-duration': mote.duration,
                '--star-delay': mote.delay,
              } as CSSProperties
            }
          >
            {mote.kind === 'sparkle' ? (
              <svg
                width={mote.size}
                height={mote.size}
                viewBox="0 0 24 24"
                fill="none"
                style={{ filter: `drop-shadow(0 0 5px ${mote.color})` }}
              >
                <path
                  d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
                  fill={mote.color}
                />
              </svg>
            ) : (
              <span
                className="block rounded-full"
                style={{
                  width: `${mote.size}px`,
                  height: `${mote.size}px`,
                  backgroundColor: mote.color,
                  boxShadow: `0 0 8px 2px ${mote.color}`,
                }}
              />
            )}
          </span>
        ))}
      </div>

      {/* Seksi Narahubung */}
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <span className="text-[15px] uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
            PUSAT INFORMASI
          </span>
          <h2
            id="heading-narahubung"
            className="font-display text-[39px] sm:text-[51px] text-[#E7ECF3] font-bold tracking-wide"
            style={{
              textShadow: '0 0 4px rgba(246, 224, 166, 0.75), 0 0 12px rgba(195, 163, 114, 0.5)',
            }}
          >
            Narahubung
          </h2>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {CONTACT_CHANNELS.map((channel, index) => (
            <article
              key={channel.id}
              className={`rounded-lg bg-[#C3A372] border-4 border-[#856429] p-6 sm:p-7 shadow-md flex flex-col justify-between transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <div>
                <span className="text-xs font-display uppercase tracking-widest text-[#131B2E]/80 block mb-1">
                  {channel.type === 'whatsapp' ? 'Pesan Langsung' : 'Media Sosial'}
                </span>
                <h3 className="font-display text-xl text-[#131B2E] font-bold tracking-wide">
                  {channel.label}
                </h3>
                {channel.handle && (
                  <p className="text-base font-body text-[#131B2E] mt-1">
                    {channel.handle}
                  </p>
                )}
                {channel.description && (
                  <p className="text-base font-body text-[#131B2E]/85 mt-2 leading-relaxed">
                    {channel.description}
                  </p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-[#131B2E]/20">
                {channel.href ? (
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-5 rounded-md bg-[#131B2E] text-white hover:bg-[#0B101D] transition-colors font-display text-xs sm:text-sm tracking-widest font-semibold focus:outline-none focus:ring-2 focus:ring-[#131B2E]"
                  >
                    {channel.type === 'instagram' ? (
                      <>
                        <InstagramIcon />
                        <span>pekmaofc</span>
                      </>
                    ) : (
                      <>
                        <span>Hubungi via WhatsApp</span>
                        <span aria-hidden="true">↗</span>
                      </>
                    )}
                  </a>
                ) : channel.type === 'whatsapp' ? (
                  <div className="grid grid-cols-2 gap-3">
                    {WHATSAPP_CONTACTS.map((contact) => (
                      <a
                        key={contact.name}
                        href={contact.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-[#131B2E] text-white hover:bg-[#0B101D] transition-colors font-display text-xs sm:text-sm uppercase tracking-widest font-semibold focus:outline-none focus:ring-2 focus:ring-[#131B2E]"
                      >
                        <PhoneIcon />
                        <span>{contact.name}</span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <span className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-5 rounded-md bg-[#131B2E] text-white/70 font-display text-xs sm:text-sm uppercase tracking-widest cursor-not-allowed">
                    Coming Soon
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
