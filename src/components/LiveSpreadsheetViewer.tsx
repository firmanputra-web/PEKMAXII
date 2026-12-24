'use client';

import { useEffect, useRef, useState } from 'react';
import { SCHEDULE_SHEETS, SCHEDULE_SPREADSHEET_EMBED_URL } from '@/data/schedule';

const POLL_INTERVAL_MS = 3000;

export default function LiveSpreadsheetViewer() {
  const [activeGid, setActiveGid] = useState<string>(SCHEDULE_SHEETS[0].gid);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [useFallbackIframe, setUseFallbackIframe] = useState<boolean>(false);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const shadowHostRef = useRef<HTMLDivElement | null>(null);
  const shadowRootRef = useRef<ShadowRoot | null>(null);
  const lastHtmlRef = useRef<string>('');

  // Inisialisasi Shadow DOM agar CSS bawaan Google Sheets tidak memengaruhi halaman utama
  useEffect(() => {
    const host = shadowHostRef.current;
    if (!host) return;
    if (!shadowRootRef.current) {
      shadowRootRef.current = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
    }
  }, []);

  // Polling live spreadsheet setiap 3 detik tanpa reset tab aktif maupun posisi scroll
  useEffect(() => {
    let cancelled = false;
    let isFirstLoadForTab = true;
    lastHtmlRef.current = '';

    const fetchSheet = async () => {
      if (document.hidden && !isFirstLoadForTab) return;

      try {
        const res = await fetch(`/api/schedule/sheet?gid=${encodeURIComponent(activeGid)}`, {
          cache: 'no-store',
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = (await res.json()) as { html?: string };
        if (cancelled || !data.html) return;

        setUseFallbackIframe(false);

        if (data.html !== lastHtmlRef.current && shadowRootRef.current) {
          const container = scrollContainerRef.current;
          const prevScrollTop = container?.scrollTop ?? 0;
          const prevScrollLeft = container?.scrollLeft ?? 0;

          shadowRootRef.current.innerHTML = data.html;
          lastHtmlRef.current = data.html;

          if (!isFirstLoadForTab && container) {
            container.scrollTop = prevScrollTop;
            container.scrollLeft = prevScrollLeft;
          }
        }

        if (isFirstLoadForTab) {
          isFirstLoadForTab = false;
          setIsLoading(false);
        }
      } catch {
        if (!cancelled && isFirstLoadForTab && !lastHtmlRef.current) {
          setUseFallbackIframe(true);
          setIsLoading(false);
        }
      }
    };

    void fetchSheet();

    const intervalId = window.setInterval(() => {
      void fetchSheet();
    }, POLL_INTERVAL_MS);

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        void fetchSheet();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [activeGid]);

  const handleSelectTab = (gid: string) => {
    if (gid === activeGid) return;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
      scrollContainerRef.current.scrollLeft = 0;
    }
    setIsLoading(true);
    setActiveGid(gid);
  };

  if (useFallbackIframe) {
    return (
      <div className="mb-8 rounded-lg border-4 border-[#856429] bg-[#131B2E] shadow-lg overflow-hidden">
        <iframe
          src={SCHEDULE_SPREADSHEET_EMBED_URL}
          title="Spreadsheet Jadwal Pertandingan PEKMA XII"
          className="w-full h-[460px] sm:h-[540px] border-0 bg-white block"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="mb-8 rounded-lg border-4 border-[#856429] bg-white shadow-lg overflow-hidden">
      {/* Area Spreadsheet yang Dapat Digulir Horizontal & Vertikal (Read-Only) */}
      <div className="relative">
        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/85 text-[#131B2E] font-body text-sm">
            Memuat spreadsheet langsung...
          </div>
        )}
        <div
          ref={scrollContainerRef}
          className="w-full h-[420px] sm:h-[500px] overflow-auto bg-white"
          aria-label="Spreadsheet Jadwal Pertandingan PEKMA XII"
        >
          <div ref={shadowHostRef} />
        </div>
      </div>

      {/* Bilah Tab Sheet Bagian Bawah (Menyerupai Google Sheets) */}
      <div
        role="tablist"
        aria-label="Pilih Tanggal Spreadsheet"
        className="flex items-center gap-1 overflow-x-auto border-t border-[#DADCE0] bg-[#F8F9FA] px-2 sm:px-3 py-1.5"
      >
        {SCHEDULE_SHEETS.map((sheet) => {
          const tabLabel = `Tanggal ${sheet.date.split(' ')[0]}`;
          const isActive = sheet.gid === activeGid;
          return (
            <button
              key={sheet.gid}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectTab(sheet.gid)}
              className={`shrink-0 px-3 py-1.5 text-xs sm:text-sm font-sans rounded-t-sm transition-colors cursor-pointer ${
                isActive
                  ? 'bg-white text-[#1A73E8] font-semibold border border-[#DADCE0] border-b-white shadow-xs'
                  : 'text-[#5F6368] hover:bg-[#E8EAED] font-medium'
              }`}
            >
              {tabLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
