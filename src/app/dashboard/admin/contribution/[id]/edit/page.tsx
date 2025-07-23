import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { ContributorEditClient } from './contribution-edit-client';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `Contributor edit | Dashboard - ${CONFIG.appName}` };

export default async function Page() {
  return <ContributorEditClient />;
}
