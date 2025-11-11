import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/common/Header';
import Navigation from '@/components/common/Navigation';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Ground News - See the story, not the spin',
  description: 'A transparent news discovery platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className} style={{ backgroundColor: '#F9F9F9' }}>
        <Header />
        <main className="max-w-7xl mx-auto px-4 py-8 pb-24">{children}</main>
        <Navigation />
      </body>
    </html>
  );
}
