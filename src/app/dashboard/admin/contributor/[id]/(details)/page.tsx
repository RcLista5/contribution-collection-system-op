import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { ContributorDetailsClient } from './contributor-details-client';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `Detalle del aportante - ${CONFIG.appName}` };

export default function Page() {
  return <ContributorDetailsClient />;
}
