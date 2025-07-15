import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { ContributorEditClient } from './contributor-edit-client';

export const metadata: Metadata = { title: `Editar aportante | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <ContributorEditClient />;
}
