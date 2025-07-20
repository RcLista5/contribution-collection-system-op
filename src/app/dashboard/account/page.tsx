import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { AccountEditClient } from './account-edit-client';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `Account edit | Dashboard - ${CONFIG.appName}` };

export default async function Page() {
  return <AccountEditClient />;
}
