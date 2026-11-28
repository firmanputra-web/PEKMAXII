import { CONTACT_CHANNELS } from '@/data/faq';

export default function FaqClient() {
  return (
    <section
      id="faq"
      aria-labelledby="heading-narahubung"
      className="scroll-mt-20 py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
    >
      {/* Seksi Narahubung Panitia */}
      <div>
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
      </div>
    </section>
  );
}
