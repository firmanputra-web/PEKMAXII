'use client';

import { useState } from 'react';
import Link from 'next/link';

interface NavItem {
  name: string;
  href: string;
  isAvailable?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { name: 'Beranda', href: '/' },
  { name: '4 Klan', href: '/#klan' },
  { name: 'Cabang Lomba', href: '/#lomba' },
  { name: 'Jadwal', href: '/#jadwal' },
  { name: 'Best Supporter', href: '/#supporter' },
  { name: 'FAQ', href: '/#faq' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#444D56]/80 bg-[#131B2E]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo Brand Lockup */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none focus:ring-1 focus:ring-[#C3A372]"
            aria-label="Beranda PEKMA XII: Fortis Spectra"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded border border-[#C3A372]/60 flex items-center justify-center bg-[#1B243B] text-[#C3A372] shadow-sm">
              <span className="font-display font-bold text-xs tracking-tighter">XII</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-base sm:text-lg tracking-wider text-[#E7ECF3] group-hover:text-[#C3A372] transition-colors">
                PEKMA XII
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C3A372]">
                Fortis Spectra
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-3" aria-label="Navigasi Utama">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-3 py-2 text-sm lg:text-base text-[#9AA7B7] hover:text-[#C3A372] transition-colors font-body relative group"
              >
                <span>{item.name}</span>
                <span className="absolute bottom-0 left-3 right-3 h-[1px] bg-[#C3A372] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </Link>
            ))}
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
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded text-[17px] text-[#E7ECF3] hover:text-[#C3A372] hover:bg-[#131B2E] transition-colors font-body"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
