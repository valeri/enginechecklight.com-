import { notFound } from 'next/navigation';
import { SitePage, keyFor, siteMetadata, subpages } from '../../../../lib/site.js';

export const dynamicParams = false;
export const generateStaticParams = () => subpages('/ru');

export async function generateMetadata({ params }) {
  const { page } = await params;
  return siteMetadata(keyFor('/ru/' + page));
}

export default async function Page({ params }) {
  const { page } = await params;
  const key = keyFor('/ru/' + page);
  if (!key) notFound();
  return <SitePage pageKey={key} />;
}
