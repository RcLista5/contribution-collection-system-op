import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { UserEditClient } from './user-edit-client';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `User edit | Dashboard - ${CONFIG.appName}` };

export default async function Page() {
  return <UserEditClient />;
}

// ----------------------------------------------------------------------
