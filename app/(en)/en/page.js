import { SitePage, siteMetadata } from '../../../lib/site.js';

export const metadata = siteMetadata('en');
export default function Page() {
  return <SitePage pageKey="en" />;
}
