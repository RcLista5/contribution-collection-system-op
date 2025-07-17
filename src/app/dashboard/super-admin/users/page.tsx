import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { UsersListView } from 'src/sections/user/view/users-list-view';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `User list | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <UsersListView />;
}
