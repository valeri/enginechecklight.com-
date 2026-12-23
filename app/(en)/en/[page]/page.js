import { notFound } from 'next/navigation';
import { SitePage, keyFor, siteMetadata, subpages } from '../../../../lib/site.js';

export const dynamicParams = false;
export const generateStaticParams = () => subpages('/en');

export async function generateMetadata({ params }) {
  const { page } = await params;
  return siteMetadata(keyFor('/en/' + page));
}

export default async function Page({ params }) {
  const { page } = await params;
  const key = keyFor('/en/' + page);
  if (!key) notFound();
  return <SitePage pageKey={key} />;
}
