'use client';

import { useState } from 'react';
import { CONTACT_CHANNELS, FAQ_DATA } from '@/data/faq';

export default function FaqClient() {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-labelledby="heading-faq"
      className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
    >
      {/* Header Halaman */}
      <header className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
          Pusat Informasi &amp; Bantuan
        </span>
        <h1
          id="heading-faq"
          className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#E7ECF3] font-bold tracking-wide"
        >
          FAQ &amp; Narahubung
        </h1>
        <div className="w-36 gold-divider mx-auto my-4">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#C3A372]" />
        </div>
        <p className="text-base sm:text-lg text-[#9AA7B7] font-body max-w-2xl mx-auto">
          Jawaban atas pertanyaan umum seputar aturan penonton, lokasi venue, serta kanal resmi komunikasi panitia PEKMA XII.
        </p>
      </header>

      {/* Accordion FAQ */}
      <div className="space-y-3 sm:space-y-4 mb-16" aria-label="Daftar Pertanyaan Umum">
        {FAQ_DATA.map((item) => {
          const isOpen = openId === item.id;
          const panelId = `faq-panel-${item.id}`;
          const buttonId = `faq-btn-${item.id}`;

          return (
            <article
              key={item.id}
              className={`academic-frame rounded-sm transition-colors ${
                isOpen ? 'border-[#C3A372]/70' : 'border-[#444D56]'
              }`}
            >
              <h2>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full text-left px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 focus:outline-none focus:ring-1 focus:ring-[#C3A372]"
                >
                  <div>
                    <span className="block text-[11px] font-display uppercase tracking-widest text-[#C3A372] mb-1">
                      {item.category}
                    </span>
                    <span className="font-display text-base sm:text-lg text-[#E7ECF3] font-semibold tracking-wide">
                      {item.question}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`w-7 h-7 rounded-sm border border-[#444D56] bg-[#131B2E] flex items-center justify-center text-[#C3A372] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-45 border-[#C3A372]' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
              </h2>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1 border-t border-[#444D56]/40"
                >
                  <p className="text-base sm:text-lg text-[#9AA7B7] font-body leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Seksi Narahubung Panitia */}
      <section aria-labelledby="heading-narahubung" className="pt-8 border-t border-[#444D56]/50">
        <div className="text-center mb-8">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
            Layanan Informasi Resmi
          </span>
          <h2
            id="heading-narahubung"
            className="font-display text-2xl sm:text-3xl text-[#E7ECF3] font-bold tracking-wide"
          >
            Narahubung Panitia
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {CONTACT_CHANNELS.map((channel) => (
            <article
              key={channel.id}
              className="academic-frame rounded-sm p-6 flex flex-col justify-between hover:border-[#C3A372]/60 transition-colors"
            >
              <div>
                <span className="text-xs font-display uppercase tracking-widest text-[#C3A372] block mb-1">
                  {channel.type === 'whatsapp' ? 'Pesan Langsung' : 'Media Sosial'}
                </span>
                <h3 className="font-display text-xl text-[#E7ECF3] font-bold tracking-wide">
                  {channel.label}
                </h3>
                <p className="text-base font-body text-[#C3A372] mt-1">
                  {channel.handle}
                </p>
                <p className="text-base font-body text-[#9AA7B7] mt-2 leading-relaxed">
                  {channel.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#444D56]/40">
                {channel.href ? (
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-5 rounded-sm border border-[#C3A372] bg-[#131B2E] text-[#C3A372] hover:bg-[#C3A372] hover:text-[#131B2E] transition-colors font-display text-xs sm:text-sm uppercase tracking-widest font-semibold"
                  >
                    <span>
                      {channel.type === 'whatsapp' ? 'Hubungi via WhatsApp' : 'Kunjungi Instagram'}
                    </span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-5 rounded-sm border border-[#444D56] bg-[#131B2E]/60 text-[#9AA7B7] font-display text-xs sm:text-sm uppercase tracking-widest cursor-not-allowed">
                    Coming Soon
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
