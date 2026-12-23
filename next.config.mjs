import { readFileSync } from 'node:fs';

const pages = JSON.parse(readFileSync(new URL('./content/site-pages.json', import.meta.url), 'utf8'));

// Old static-site and app URLs keep working.
const redirects = [
  ...Object.entries(pages).map(([key, p]) => ({ source: `/${key}.html`, destination: p.route, permanent: true })),
  { source: '/ai/index.html', destination: '/ai', permanent: true },
  { source: '/privacy.html', destination: '/ai/privacy.html', permanent: true },
];

/** @type {import('next').NextConfig} */
export default {
  poweredByHeader: false,
  experimental: { globalNotFound: true },
  async redirects() {
    return redirects;
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // geolocation: the booking form can add the visitor's location; camera: scanning a code photo
          { key: 'Permissions-Policy', value: 'geolocation=(self), microphone=(), camera=(self)' },
          { key: 'X-Frame-Options', value: 'DENY' },
        ],
      },
      { source: '/sw.js', headers: [{ key: 'Cache-Control', value: 'no-cache' }] },
      // The app's worker lives in /ai/ but controls /ai itself (no trailing slash), so allow scope "/ai".
      { source: '/ai/sw.js', headers: [{ key: 'Cache-Control', value: 'no-cache' }, { key: 'Service-Worker-Allowed', value: '/' }] },
    ];
  },
};
