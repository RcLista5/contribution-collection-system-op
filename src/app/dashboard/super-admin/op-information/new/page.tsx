import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { OpInformationNewClient } from './op-information-new-client';

// ----------------------------------------------------------------------

export const metadata: Metadata = {
  title: `Actualizar organización política - ${CONFIG.appName}`,
};

export default function Page() {
  return <OpInformationNewClient />;
}
