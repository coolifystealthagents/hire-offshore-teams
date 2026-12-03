import type { Metadata } from 'next';
import Script from 'next/script';
import { Header, Footer } from '@/components/SiteChrome';
import { site } from '@/lib/site';
import './globals.css';
import './work-sample.css';
import './edition.css';

import "./site-chrome-fixes.css";
import "./service-page.css";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: { default: 'Hire Offshore Teams | Connected Distributed Operations', template: `%s | ${site.name}` },
  description: site.heroBody,
  applicationName: site.name,
  authors: [{ name: `${site.name} Editorial Team` }],
  creator: site.name,
  openGraph: { type: 'website', siteName: site.name, title: 'Hire Offshore Teams | Connected Distributed Operations', description: site.heroBody, url: '/', images: [{ url: '/images/home-hero-team.jpg', width: 1536, height: 1024, alt: 'Offshore operations specialists coordinating a distributed workflow' }] },
  twitter: { card: 'summary_large_image', title: 'Hire Offshore Teams | Connected Distributed Operations', description: site.heroBody, images: ['/images/home-hero-team.jpg'] },
  alternates: { canonical: '/' },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-design={site.design}><body data-edition="hireoffshoreteams" style={{ '--primary': site.primary, '--secondary': site.secondary, '--accent': site.accent, '--canvas': site.canvas, '--ink': site.ink, '--display': site.displayFont, '--body': site.bodyFont } as React.CSSProperties}><Header />{children}<Footer /><Script id="acr-tracker-config" strategy="beforeInteractive">{`window.ACR_TRACKER_CONFIG={siteId:'${site.siteId}',endpoint:'/ingest/track',debug:false};`}</Script><Script src="https://acrtracking.stealthagents.us/v1/tracker.js" strategy="afterInteractive" />
  <Script
    id="databull-analytics"
    src="https://databull.stealthagents.us/js/script.js"
    data-website-id="dc_5w9b079e3y1uy2"
    data-domain="hireoffshoreteams.com"
    strategy="afterInteractive"
  /></body></html>;
}
