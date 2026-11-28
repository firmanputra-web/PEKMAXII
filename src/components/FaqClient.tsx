import { CONTACT_CHANNELS } from '@/data/faq';

const WHATSAPP_CONTACTS = [
  { name: 'Awan', href: 'https://wa.me/6281540946579' },
  { name: 'Willman', href: 'https://wa.me/6282273898389' },
] as const;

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
  return (
    <section
      id="faq"
      aria-labelledby="heading-narahubung"
      className="scroll-mt-20 py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
    >
      {/* Seksi Narahubung */}
      <div>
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {CONTACT_CHANNELS.map((channel) => (
            <article
              key={channel.id}
              className="rounded-lg bg-[#C3A372] border-4 border-[#856429] p-6 sm:p-7 shadow-md flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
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
