import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { NotAuthorizedView } from 'src/sections/error/not-autorized-view';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `403 forbidden! | Error - ${CONFIG.appName}` };

export default function Page() {
  return <NotAuthorizedView />;
}
