'use client';

import { useEffect, useState } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer({ targetDate }: { targetDate?: string }) {
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setMounted(true);
    // Tanggal default Hari-H PEKMA XII: Fortis Spectra
    const eventTime = targetDate ? new Date(targetDate).getTime() : new Date('2026-10-24T08:00:00+07:00').getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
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

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (!mounted) {
    return (
      <div className="w-full max-w-xl mx-auto grid grid-cols-4 gap-2 sm:gap-4 my-6 opacity-60">
        {['Hari', 'Jam', 'Menit', 'Detik'].map((unit, idx) => (
          <div
            key={idx}
            className="academic-frame rounded-sm p-2 sm:p-3 text-center border border-[#444D56]"
          >
            <span className="block font-display text-xl sm:text-3xl text-[#C3A372]">--</span>
            <span className="text-[11px] sm:text-xs tracking-widest text-[#9AA7B7] uppercase font-body">{unit}</span>
          </div>
        ))}
      </div>
    );
  }

  const units: { label: string; value: number }[] = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  return (
    <div className="w-full max-w-xl mx-auto my-6" aria-label="Hitung Mundur Hari-H PEKMA XII">
      <div className="text-center mb-2">
        <span className="text-xs uppercase tracking-[0.2em] text-[#C3A372] font-display">
          Menuju Hari-H Pembukaan
        </span>
      </div>
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {units.map((item, idx) => (
          <div
            key={idx}
            className="academic-frame rounded-sm p-2.5 sm:p-4 text-center border border-[#444D56] hover:border-[#C3A372]/40 transition-colors"
          >
            <span className="block font-display text-2xl sm:text-4xl text-[#E7ECF3] tracking-wider">
              {String(item.value).padStart(2, '0')}
            </span>
            <span className="block mt-1 text-[11px] sm:text-xs tracking-widest text-[#9AA7B7] uppercase font-body">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
