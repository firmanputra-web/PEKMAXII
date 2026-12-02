'use client';

import { useEffect, useState } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const DEFAULT_TARGET_ISO = '2027-01-08T00:00:00+07:00';

export default function CountdownTimer({ targetDate }: { targetDate?: string }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    // Target hitung mundur resmi: 8 Januari 2027 pukul 00.00 WIB
    const eventTime = targetDate ? new Date(targetDate).getTime() : new Date(DEFAULT_TARGET_ISO).getTime();

    const calculateTime = () => {
      const now = Date.now();
      const difference = eventTime - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    const initialTimer = setTimeout(calculateTime, 0);
    const interval = setInterval(calculateTime, 1000);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [targetDate]);

  const units: { label: string; value: number | null }[] = [
    { label: 'Days', value: timeLeft ? timeLeft.days : null },
    { label: 'Hours', value: timeLeft ? timeLeft.hours : null },
    { label: 'Minutes', value: timeLeft ? timeLeft.minutes : null },
    { label: 'Seconds', value: timeLeft ? timeLeft.seconds : null },
  ];

  const isStarted =
    timeLeft !== null &&
    timeLeft.days === 0 &&
    timeLeft.hours === 0 &&
    timeLeft.minutes === 0 &&
    timeLeft.seconds === 0;

  return (
    <div className="w-full flex flex-col items-center my-6 px-2" aria-label="Hitung Mundur Hari-H PEKMA XII">
      {/* Tabung Horizontal Tunggal */}
      <div className="relative inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-x-2.5 gap-y-1 sm:gap-x-5 rounded-full bg-[#131B2E]/95 border border-[#444D56] px-5 py-2.5 sm:px-8 sm:py-3.5 shadow-lg max-w-full">
        {/* Garis Horizontal Emas di Tepi Garis Bagian Atas */}
        <span
          aria-hidden="true"
          className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-12 h-[2px] bg-[#C3A372] opacity-80 pointer-events-none"
        />

        {units.map((item) => (
          <div key={item.label} className="inline-flex items-baseline gap-1 sm:gap-1.5 whitespace-nowrap">
            <span className="overflow-hidden inline-flex items-center">
              <span
                key={`${item.label}-${item.value === null ? 'empty' : item.value}`}
                className="inline-block font-display font-bold text-[15px] sm:text-xl md:text-2xl text-white tabular-nums animate-countdown-roll"
                style={{
                  textShadow: '0 0 6px rgba(255, 255, 255, 0.85), 0 0 12px rgba(255, 255, 255, 0.45)',
                }}
              >
                {item.value === null ? '--' : item.value}
              </span>
            </span>
            <span className="font-body text-[13px] sm:text-base md:text-lg text-[#E7ECF3]/90">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <div className="text-center mt-3">
        <span
          className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#C3A372] font-display"
          style={{
            textShadow: '0 0 2px rgba(246, 224, 166, 0.45), 0 0 6px rgba(195, 163, 114, 0.25)',
          }}
        >
          {isStarted ? 'Event has started!' : 'Menuju Hari-H Pembukaan'}
        </span>
      </div>
    </div>
  );
}
