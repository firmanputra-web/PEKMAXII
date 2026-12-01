const MARQUEE_TEXT =
  '🌟 Solarix • Patronix • Vyridian • Levastra • AETERNA FATI TENTATIO • Solarix • Patronix • Vyridian • Levastra 🌟 Solarix • Patronix • Vyridian • Levastra • AETERNA FATI TENTATIO • Solarix • Patronix • Vyridian • Levastra 🌟';

const TEXT_STYLE = {
  fontFamily:
    'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  textShadow: '0 0 8px rgba(255, 255, 255, 0.85), 0 0 16px rgba(147, 197, 253, 0.6)',
};

export default function ClanMarquee() {
  return (
    <div
      aria-label="Sorotan Klan PEKMA XII"
      className="w-full overflow-hidden py-3 sm:py-4 select-none"
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)',
      }}
    >
      <div className="flex w-max whitespace-nowrap animate-clan-marquee">
        <span
          className="inline-block pr-44 sm:pr-[270px] text-sm sm:text-[15px] font-medium tracking-wide text-[#E7ECF3]"
          style={TEXT_STYLE}
        >
          {MARQUEE_TEXT}
        </span>
        <span
          aria-hidden="true"
          className="inline-block pr-44 sm:pr-[270px] text-sm sm:text-[15px] font-medium tracking-wide text-[#E7ECF3]"
          style={TEXT_STYLE}
        >
          {MARQUEE_TEXT}
        </span>
      </div>
    </div>
  );
}
