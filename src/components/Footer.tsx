import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#444D56] bg-[#101726] text-[#9AA7B7] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Monogram Lockup */}
        <div className="w-10 h-10 rounded border border-[#C3A372]/60 flex items-center justify-center bg-[#1B243B] text-[#C3A372] mb-3">
          <span className="font-display font-bold text-xs tracking-tighter">XII</span>
        </div>

        <h3 className="font-display text-lg sm:text-xl text-[#E7ECF3] font-bold tracking-wider">
          PEKMA XII: FORTIS SPECTRA
        </h3>
        <p className="font-body italic text-sm text-[#C3A372] mt-0.5">
          &ldquo;Different Strengths, One Light&rdquo;
        </p>

        {/* Tautan Cepat */}
        <nav aria-label="Tautan Footer" className="flex flex-wrap justify-center gap-4 sm:gap-6 my-6 text-xs sm:text-sm font-body">
          <Link href="/" className="hover:text-[#C3A372] transition-colors">Beranda</Link>
          <Link href="/#klan" className="hover:text-[#C3A372] transition-colors">4 Klan</Link>
          <Link href="/#lomba" className="hover:text-[#C3A372] transition-colors">Cabang Lomba</Link>
          <Link href="/#jadwal" className="hover:text-[#C3A372] transition-colors">Jadwal</Link>
          <Link href="/#supporter" className="hover:text-[#C3A372] transition-colors">Best Supporter</Link>
          <Link href="/#faq" className="hover:text-[#C3A372] transition-colors">FAQ</Link>
        </nav>

        <div className="w-48 gold-divider my-2">
          <span className="w-1 h-1 rotate-45 bg-[#C3A372]" />
        </div>

        <p className="text-xs text-[#9AA7B7]/80 font-body mt-2">
          Portal Informasi Resmi Pekan Mahasiswa XII • Politeknik Keuangan Negara STAN
        </p>
        <p className="text-[11px] text-[#444D56] font-body mt-1">
          Dikelola untuk kepentingan informasi dan dokumentasi internal mahasiswa.
        </p>
      </div>
    </footer>
  );
}
