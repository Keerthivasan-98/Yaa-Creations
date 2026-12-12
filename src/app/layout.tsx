import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Manrope } from 'next/font/google';
import Script from 'next/script';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ScrollProgress, SmoothScroll } from '@/components/motion';
import { JsonLd } from '@/components/site';
import { organizationLd } from '@/lib/seo';
import { site } from '@/data/site';
import './globals.css';

const body = Manrope({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const head = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-head', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'YAA Creations | AI & Custom Software Development Company', template: '%s | YAA Creations' },
  description: site.description,
  applicationName: site.name,
  verification: { google: site.googleVerification },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
  other: { 'geo.region': 'IN-TN', 'geo.placename': 'Chennai; Rasipuram' },
};
const themeScript = `try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}`;
export const viewport: Viewport = { themeColor: '#080131' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="en" className={`${body.variable} ${head.variable}`} suppressHydrationWarning>
      <body>
        {/* Runs before the page paints, so a saved light choice never flashes dark. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <SmoothScroll />
        <ScrollProgress />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={organizationLd()} />
        {ga && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(ga)});`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
