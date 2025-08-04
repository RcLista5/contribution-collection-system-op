import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { ContributorDetailsClient } from './contribution-details-client';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `Contributor details | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <ContributorDetailsClient />;
}
