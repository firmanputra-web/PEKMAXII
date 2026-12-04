'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PEKMA_LOGO_SRC, SHOW_PEKMA_LOGO } from '@/config/branding';

interface NavItem {
  name: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { name: 'Home', href: '/' },
  { name: 'Clans', href: '/#klan' },
  { name: 'Competition', href: '/lomba' },
  { name: 'Schedule', href: '/jadwal' },
  { name: 'Attendance', href: '/best-supporter' },
  { name: 'FAQ', href: '/#faq' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [homeActiveHref, setHomeActiveHref] = useState<string>('/');
  const pathname = usePathname();

  // Scroll-spy di halaman Beranda agar indikator emas header bergeser mengikuti bagian yang dilihat
  useEffect(() => {
    if (pathname !== '/') return;

    const handleScroll = () => {
      const klanEl = document.getElementById('klan');
      const faqEl = document.getElementById('faq');
      const offset = 160;

      if (faqEl && faqEl.getBoundingClientRect().top <= offset) {
        setHomeActiveHref('/#faq');
      } else if (klanEl && klanEl.getBoundingClientRect().top <= offset) {
        setHomeActiveHref('/#klan');
      } else {
        setHomeActiveHref('/');
      }
    };

    const initTimer = setTimeout(handleScroll, 0);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(initTimer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pathname]);

  const activeHref = pathname === '/' ? homeActiveHref : pathname;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false);
    if ((href === '/#klan' || href === '/#faq') && pathname === '/') {
      e.preventDefault();
      const targetId = href.slice(2);
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B101D]/95 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.35)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo Brand Lockup */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none focus:ring-1 focus:ring-[#C3A372]"
            aria-label="Beranda PEKMA XII: Fortis Spectra"
          >
            {SHOW_PEKMA_LOGO && (
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded overflow-hidden">
                <Image
                  src={PEKMA_LOGO_SRC}
                  alt="Logo PEKMA XII"
                  fill
                  sizes="40px"
                  className="object-contain"
                  priority
                />
              </div>
            )}
            <div className="flex flex-col">
              <span className="font-display font-bold text-base sm:text-lg tracking-wider text-[#E7ECF3] group-hover:text-[#C3A372] transition-colors">
                PEKMA XII
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C3A372]">
                AETERNA FATI TENTATIO
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-3" aria-label="Navigasi Utama">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-2 text-sm lg:text-base transition-colors font-body relative group ${
                    isActive ? 'text-[#C3A372]' : 'text-[#9AA7B7] hover:text-[#C3A372]'
                  }`}
                >
                  <span>{item.name}</span>
                  <span
                    className={`absolute bottom-0 left-3 right-3 h-[2px] bg-[#C3A372] transition-transform duration-300 origin-center ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded border border-[#444D56] bg-[#1B243B] text-[#E7ECF3] hover:text-[#C3A372] focus:outline-none focus:ring-1 focus:ring-[#C3A372]"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Tutup navigasi' : 'Buka navigasi'}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                aria-hidden="true"
              >
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <nav
          id="mobile-menu"
          className="md:hidden border-b border-[#444D56] bg-[#1B243B] px-4 pt-3 pb-5 space-y-1 shadow-2xl animate-in slide-in-from-top duration-200"
          aria-label="Navigasi Seluler"
        >
          <div className="border-b border-[#444D56]/50 pb-2 mb-2">
            <p className="text-[11px] uppercase tracking-widest text-[#C3A372] font-display">
              Menu Navigasi
            </p>
          </div>
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`block px-3 py-2.5 rounded text-[17px] transition-colors font-body ${
                  isActive
                    ? 'text-[#C3A372] bg-[#0B101D] border-l-2 border-[#C3A372]'
                    : 'text-[#E7ECF3] hover:text-[#C3A372] hover:bg-[#0B101D]'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
