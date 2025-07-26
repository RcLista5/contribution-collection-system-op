import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { AccountEditClient } from './account-edit-client';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `Editar Cuenta - ${CONFIG.appName}` };

export default async function Page() {
  return <AccountEditClient />;
}
