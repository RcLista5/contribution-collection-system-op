import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { ContributorDetailsClient } from './contribution-details-client';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `Contributor details | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <ContributorDetailsClient />;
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
//   const res = await axios.get(endpoints.contributor.list);
//   console.log("res",res)
//   const data: IContributorItem[] = CONFIG.isStaticExport
//     ? res.data.products
//     : res.data.products.slice(0, 1);

//   return data.map((contributor: IContributorItem) => ({
//     id: contributor.contributor_id,
//   }));
// }
