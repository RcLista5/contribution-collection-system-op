import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { CollectionCreateView } from 'src/sections/contribution/view';

// ----------------------------------------------------------------------

export const metadata: Metadata = {
  title: `Create a new collection | Dashboard - ${CONFIG.appName}`,
};

export default function Page() {
  return <CollectionCreateView />;
}
