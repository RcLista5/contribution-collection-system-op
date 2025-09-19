import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { CollectionListView } from 'src/sections/contribution/view/collection-list-view';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `Lista de Aportes | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <CollectionListView />;
}
