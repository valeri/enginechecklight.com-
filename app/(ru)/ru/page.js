import { SitePage, siteMetadata } from '../../../lib/site.js';

export const metadata = siteMetadata('ru');
export default function Page() {
  return <SitePage pageKey="ru" />;
}
