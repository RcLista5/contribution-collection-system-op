import { CONFIG } from 'src/global-config';

import { NotFoundView } from 'src/sections/error';

// ----------------------------------------------------------------------

export const metadata = { title: `404 Página no encontrada - ${CONFIG.appName}` };

export default function Page() {
  return <NotFoundView />;
}
