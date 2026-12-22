import type { Metadata, Viewport } from 'next';
import { Karantina, Rubik } from 'next/font/google';
import './globals.css';

const rubik = Rubik({ subsets: ['hebrew', 'latin', 'latin-ext'], variable: '--font-rubik' });
const karantina = Karantina({ subsets: ['hebrew', 'latin', 'latin-ext'], weight: '700', variable: '--font-karantina' });
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  title: 'פורטוגזית לריו',
  description: 'שיעורים קצרים בפורטוגזית ברזילאית',
  manifest: `${base}/manifest.webmanifest`,
  icons: { icon: `${base}/icon-192.png`, apple: `${base}/icon-180.png` },
  appleWebApp: { capable: true, title: 'פורטוגזית', statusBarStyle: 'default' },
  robots: { index: false },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#e0f2fe' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={`${rubik.variable} ${karantina.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
