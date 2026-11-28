import { CLANS_DATA } from '@/data/clans';
import ClanCard from './ClanCard';

export default function ClanSection() {
  return (
    <section
      id="klan"
      aria-labelledby="heading-klan"
      className="scroll-mt-20 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
        <span className="text-[15px] uppercase tracking-[0.25em] text-[#C3A372] font-display block mb-2">
          ~Four Forces, One Light~
        </span>
        <h2
          id="heading-klan"
          className="font-display text-[39px] sm:text-[51px] text-[#E7ECF3] font-bold tracking-wide"
          style={{
            textShadow: '0 0 4px rgba(246, 224, 166, 0.75), 0 0 12px rgba(195, 163, 114, 0.5)',
          }}
        >
          🎯THE CLANS🎯
        </h2>
      </div>

      {/* Grid 4 Klan Setara: 1 kolom di HP, 2 kolom di Tablet, 4 kolom di Desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {CLANS_DATA.map((clan) => (
          <ClanCard key={clan.id} clan={clan} />
        ))}
      </div>
    </section>
  );
}
