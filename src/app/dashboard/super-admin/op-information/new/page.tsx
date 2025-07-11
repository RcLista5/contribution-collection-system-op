import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { OpInformationNewClient } from './op-information-new-client';

// ----------------------------------------------------------------------

export const metadata: Metadata = {
  title: `Create a new collection | Dashboard - ${CONFIG.appName}`,
};

export default function Page() {
  return <OpInformationNewClient />;
}
