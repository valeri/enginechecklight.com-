import Script from 'next/script';
import page from '../../../content/ai-page.json';
import { SITE_URL } from '../../../lib/site.js';

// The AI diagnosis app (public/ai/app.js) renders itself into #app and calls /api/*.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: 'AI დიაგნოსტიკა | ECLight' },
  description: 'Check-engine light on? Enter the error code, a photo, the sound or a description and get the likely cause, whether it is safe to drive, and a fair repair price.',
  manifest: '/ai/manifest.webmanifest',
  icons: { icon: [{ url: '/ai/icons/favicon-32.png', sizes: '32x32' }, { url: '/ai/icons/icon.svg', type: 'image/svg+xml' }], apple: '/ai/icons/apple-touch-icon.png' },
  appleWebApp: { capable: true, title: 'ECLight' },
  openGraph: { title: 'AI დიაგნოსტიკა | ECLight', description: 'AI car diagnosis from an error code, photo, sound or description.', images: ['/ai/icons/icon-512.png'], url: '/ai' },
};

export default function Page() {
  return (
    <>
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: page.body }} />
      <Script src="/ai/app.js" strategy="afterInteractive" />
    </>
  );
}
