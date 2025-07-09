import type { Metadata } from 'next';
import type { RootState } from 'src/store';

import { useSelector } from 'react-redux';

import { CONFIG } from 'src/global-config';

import { ContributorEditView } from 'src/sections/contributor/view';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `Contributor edit | Dashboard - ${CONFIG.appName}` };

type Props = {
  params: Promise<{ id: string }>;
};

export default function Page({ params }: Props) {
  const contributor = useSelector((state: RootState) => state.contributor.contributorData);
  // const { id } = await params;
  // console.log('params:', params);
  // const { contributor } = await getContributor(id);

  return <ContributorEditView contributor={contributor} />;
}

// ----------------------------------------------------------------------

/**
 * Static Exports in Next.js
 *
 * 1. Set `isStaticExport = true` in `next.config.{mjs|ts}`.
 * 2. This allows `generateStaticParams()` to pre-render dynamic routes at build time.
 *
 * For more details, see:
 * https://nextjs.org/docs/app/building-your-application/deploying/static-exports
 *
 * NOTE: Remove all "generateStaticParams()" functions if not using static exports.
 */
// export async function generateStaticParams() {
//   console.log('res1-->:', endpoints.contributor.list);
//   const res = await axios.get(endpoints.contributor.list);
//   console.log('res1:', res);
//   const data: IContributorItem[] = CONFIG.isStaticExport
//     ? res.data.products
//     : res.data.products.slice(0, 1);

//   return data.map((contributor) => ({
//     id: contributor.id,
//   }));
// }
