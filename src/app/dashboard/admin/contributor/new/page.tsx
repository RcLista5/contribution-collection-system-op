import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { ContributorCreateView } from 'src/sections/contributor/view';

export const metadata: Metadata = {
  title: `Crear un nuevo aportante | Dashboard - ${CONFIG.appName}`,
};

export default function Page() {
  return <ContributorCreateView />;
}
