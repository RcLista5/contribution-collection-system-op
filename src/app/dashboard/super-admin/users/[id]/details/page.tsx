import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { UserDetailsClient } from './user-details-client';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `User details | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <UserDetailsClient />;
}
