import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { site, siteUrl } from '@/config/site';
import './globals.css';

const display = localFont({
  src: [
    { path: '../fonts/PassionOne_400Regular.ttf', weight: '400' },
    { path: '../fonts/PassionOne_700Bold.ttf', weight: '700' },
  ],
  variable: '--font-display',
});
const body = localFont({ src: '../fonts/Rubik_500Medium.ttf', weight: '500', variable: '--font-body' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: 'website', siteName: site.name, title: site.title, description: site.description },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#3a1720' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
