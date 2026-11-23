import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CookieConsent } from '@/components/layout/CookieConsent';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  metadataBase: new URL('https://calcolosmart.com'),
  title: {
    default: 'CalcoloSmart: Calcolatori e Strumenti Online Gratuiti in Italiano',
    template: '%s | CalcoloSmart',
  },
  description:
    'CalcoloSmart.com - Calcolatori e strumenti online gratuiti in italiano. Calcoli semplici, risultati immediati per percentuali, sconti, IVA, bollo auto, stipendio netto, date, conversioni e PDF.',
  applicationName: 'CalcoloSmart',
  authors: [{ name: 'Redazione CalcoloSmart.com', url: 'https://calcolosmart.com' }],
  keywords: [
    'calcolatori online',
    'calcolo percentuale',
    'calcolo sconto',
    'scorporo IVA',
    'calcolo stipendio netto',
    'bollo auto',
    'codice fiscale',
    'unire PDF',
    'convertitore unità',
  ],
  alternates: {
    canonical: 'https://calcolosmart.com',
  },
  openGraph: {
    title: 'CalcoloSmart: Calcolatori e Strumenti Online Gratuiti in Italiano',
    description:
      'CalcoloSmart.com - Calcolatori e strumenti online gratuiti in italiano. Calcoli semplici, risultati immediati per percentuali, sconti, IVA, bollo auto, stipendio netto, date, conversioni e PDF.',
    url: 'https://calcolosmart.com',
    siteName: 'CalcoloSmart',
    locale: 'it_IT',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CalcoloSmart: Calcolatori e Strumenti Online Gratuiti in Italiano',
    description:
      'CalcoloSmart.com - Calcolatori e strumenti online gratuiti in italiano. Calcoli semplici, risultati immediati per percentuali, sconti, IVA, bollo auto, stipendio netto, date, conversioni e PDF.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'CalcoloSmart',
    url: 'https://calcolosmart.com',
    description: 'Piattaforma gratuita di calcolatori e convertitori online in lingua italiana.',
    inLanguage: 'it-IT',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://calcolosmart.com/?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'CalcoloSmart',
    url: 'https://calcolosmart.com',
    logo: 'https://calcolosmart.com/favicon.svg',
    sameAs: [],
  };

  return (
    <html lang="it" className="scroll-smooth">
      <head>
        <meta name="google-site-verification" content="-dJQzqGeYaM1b-AYFV_g8bjisz1-xf7EfwzXauAplcw" />
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-0HDKNVKMG5"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-0HDKNVKMG5');
            `,
          }}
        />
        <JsonLd data={websiteSchema} />
        <JsonLd data={organizationSchema} />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased selection:bg-blue-600 selection:text-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
