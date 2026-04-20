import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import OfflineBanner from '@/components/ui/OfflineBanner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'DevTrackr',
  description: 'Skill and productivity analytics platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} relative min-h-screen overflow-x-hidden`}>
        <Providers>
          <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: "url('/backgrounds/neon-grid.gif')" }}
            />
            <div className="absolute inset-0 bg-slate-950/70" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(6,182,212,0.18),transparent_60%),radial-gradient(circle_at_bottom,rgba(59,130,246,0.18),transparent_60%)]" />
          </div>
          <div className="relative z-10">
            <OfflineBanner />
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
