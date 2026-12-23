import { SiteDocument } from '../../lib/site.js';
export { viewport } from '../../lib/site.js';

export default function Layout({ children }) {
  return <SiteDocument lang="en">{children}</SiteDocument>;
}
