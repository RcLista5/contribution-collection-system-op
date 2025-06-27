import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { ContributorListView } from 'src/sections/contributor/view';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `Contributor list | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <ContributorListView />;
}
