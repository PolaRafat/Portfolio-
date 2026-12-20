import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans_Arabic, Inter } from 'next/font/google';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { getDirection, isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import type { LocaleParams } from '@/lib/metadata';
import '../globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-plex-arabic',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0B0D12',
  colorScheme: 'dark',
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);

  return {
    title: {
      default: dict.meta.title,
      template: `%s — ${dict.meta.name}`,
    },
    description: dict.meta.description,
    applicationName: dict.meta.name,
    icons: {
      icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      type: 'website',
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleParams & { children: ReactNode }) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <html lang={locale} dir={getDirection(locale)} className={`${inter.variable} ${plexArabic.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          {dict.common.skipToContent}
        </a>
        <div className="flex min-h-dvh flex-col">
          <SiteHeader locale={locale} dict={dict} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter locale={locale} dict={dict} />
        </div>
      </body>
    </html>
  );
}
