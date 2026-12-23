// ECLight site pages. Their markup lives in content/site-pages.json (one entry per page:
// route, language, head data and body HTML); these helpers turn an entry into a Next.js page.
import Script from 'next/script';
import pages from '../content/site-pages.json';

export const SITE_URL = (process.env.SITE_URL || 'https://enginechecklight.com').replace(/\/+$/, '');
const FONT = { ka: '/georgian.woff2', en: '/latin.woff2', ru: '/cyrillic.woff2' };
const THEME = 'try{const m=localStorage.getItem("rg-mode");if(m)document.documentElement.dataset.mode=m}catch{}';

export const viewport = { themeColor: '#ffffff' };

// The <html> document shared by every language group's root layout.
export function SiteDocument({ lang, styles = ['/site.css'], children }) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <link rel="preload" href={FONT[lang] ?? FONT.ka} as="font" type="font/woff2" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
        {styles.map((href) => <link key={href} rel="stylesheet" href={href} />)}
      </head>
      <body>{children}</body>
    </html>
  );
}

const byRoute = Object.fromEntries(Object.entries(pages).map(([key, p]) => [p.route, key]));
export const keyFor = (route) => byRoute[route];

// Sub-page slugs under a language prefix ('' for Georgian, '/en', '/ru'), for generateStaticParams.
export function subpages(prefix) {
  const lang = prefix.slice(1) || 'ka';
  return Object.values(pages)
    .filter((p) => p.lang === lang && p.route !== (prefix || '/'))
    .map((p) => ({ page: p.route.slice(prefix.length + 1) }));
}

export function siteMetadata(key) {
  const p = pages[key];
  if (!p) return {};
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: p.route, languages: p.alternates ? { ...p.alternates, 'x-default': p.alternates.ka } : undefined },
    openGraph: { title: p.og.title, description: p.og.description, type: 'website', siteName: p.og.site_name, locale: p.og.locale, url: p.route, images: ['/og.png'] },
    icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }], apple: '/icon-180.png' },
  };
}

export function SitePage({ pageKey }) {
  const p = pages[pageKey];
  return (
    <>
      {p.jsonld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: p.jsonld }} />}
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: p.body }} />
      <Script src="/site.js" strategy="afterInteractive" />
    </>
  );
}
