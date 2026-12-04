import Image from 'next/image';
import Link from 'next/link';
import { PEKMA_LOGO_SRC, SHOW_PEKMA_LOGO } from '@/config/branding';

export default function Footer() {
  return (
    <footer className="relative z-10 w-full bg-[#0B101D] text-[#9AA7B7] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Monogram Lockup */}
        {SHOW_PEKMA_LOGO && (
          <div className="relative w-11 h-11 mb-3">
            <Image
              src={PEKMA_LOGO_SRC}
              alt="Logo PEKMA XII"
              fill
              sizes="44px"
              className="object-contain"
            />
          </div>
        )}

        <h2 className="font-display text-lg sm:text-xl text-[#E7ECF3] font-bold tracking-wider">
          PEKMA XII: AETERNA FATI TENTATIO
        </h2>
        <p className="font-body italic text-sm text-[#C3A372] mt-0.5">
          &ldquo;FORGED IN TRIALS, BOUND FOR ETERNITY&rdquo;
        </p>

        {/* Tautan Cepat */}
        <nav
          aria-label="Tautan Footer"
          className="flex flex-wrap justify-center gap-4 sm:gap-6 my-6 text-sm font-body"
        >
          <Link href="/" className="hover:text-[#C3A372] transition-colors">
            Home
          </Link>
          <Link href="/#klan" className="hover:text-[#C3A372] transition-colors">
            Clans
          </Link>
          <Link href="/lomba" className="hover:text-[#C3A372] transition-colors">
            Competition
          </Link>
          <Link href="/jadwal" className="hover:text-[#C3A372] transition-colors">
            Schedule
          </Link>
          <Link href="/best-supporter" className="hover:text-[#C3A372] transition-colors">
            Attendance
          </Link>
          <Link href="/#faq" className="hover:text-[#C3A372] transition-colors">
            FAQ
          </Link>
        </nav>

        <p className="text-sm font-body text-[#9AA7B7] text-center">
          &copy;Panitia PEKMA XII
        </p>
      </div>
    </footer>
  );
}
