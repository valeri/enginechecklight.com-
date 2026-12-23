import { SiteDocument } from '../../lib/site.js';
export { viewport } from '../../lib/site.js';

// The AI diagnosis service. Its script sets <html lang> to the language the visitor picks.
export default function Layout({ children }) {
  return <SiteDocument lang="ka" styles={['/shell.css', '/ai/app.css']}>{children}</SiteDocument>;
}
