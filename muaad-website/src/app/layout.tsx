import type { Metadata } from 'next';
import { IBM_Plex_Sans_Arabic, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-arabic',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'مُعاد — نعيد تدوير المعادن إلى ذهب | MUAAD',
  description: 'شركة تعمل على فرص السكراب والهدم عبر مزادات رسمية ومنهجية تقييم منضبطة وربط تمويلي عند الحاجة',
  keywords: 'سكراب, هدم, مزادات, اعتماد, تمويل جماعي, معاد, السعودية, اقتصاد دائري',
  openGraph: {
    title: 'مُعاد — نعيد تدوير المعادن إلى ذهب | MUAAD',
    description: 'شركة تعمل على فرص السكراب والهدم عبر مزادات رسمية ومنهجية تقييم منضبطة وربط تمويلي عند الحاجة',
    locale: 'ar_SA',
    type: 'website',
    siteName: 'مُعاد | MUAAD',
    url: 'https://muaad.minthar.net',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'مُعاد — نعيد تدوير المعادن إلى ذهب | MUAAD',
    description: 'شركة تعمل على فرص السكراب والهدم عبر مزادات رسمية ومنهجية تقييم منضبطة',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://muaad.minthar.net',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${ibmPlexArabic.variable} ${ibmPlexMono.variable}`}>
      <body className="font-[var(--font-arabic)] antialiased bg-bg-primary text-silver-100 selection:bg-bronze-500 selection:text-silver-50">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:end-4 focus:z-[300] focus:bg-accent focus:text-silver-50 focus:px-4 focus:py-2 focus:rounded-lg focus:outline-none"
        >
          تخطي إلى المحتوى الرئيسي
        </a>
        {children}
      </body>
    </html>
  );
}
