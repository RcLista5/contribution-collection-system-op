import { CONFIG } from 'src/global-config';

import { ReportsDetailsView } from 'src/sections/reports/contributor-role/view/reports-details-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <ReportsDetailsView />;
}
