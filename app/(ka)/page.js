import { SitePage, siteMetadata } from '../../lib/site.js';

export const metadata = siteMetadata('index');
export default function Page() {
  return <SitePage pageKey="index" />;
}
