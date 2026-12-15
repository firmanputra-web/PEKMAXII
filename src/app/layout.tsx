import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SplashScreen from '@/components/SplashScreen';

export const metadata: Metadata = {
  title: 'PEKMA XII: Aeterna Fati Tentatio | Portal Resmi',
  description:
    'Portal Informasi Resmi Pekan Mahasiswa XII: Aeterna Fati Tentatio. Menyatukan 4 klan mahasiswa Politeknik Keuangan Negara STAN dalam semangat akademik, seni, dan olahraga.',
  icons: {
    icon: '/images/pekma-logo.png',
    shortcut: '/images/pekma-logo.png',
    apple: '/images/pekma-logo.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#131B2E',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-[#131B2E] text-[#E7ECF3] antialiased">
        <SplashScreen />
        <Navbar />
        <main className="flex-1 w-full" id="main-content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
