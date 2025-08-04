'use client';

import type { RootState } from 'src/store';

import { useSelector } from 'react-redux';

import { AccountGeneralView } from 'src/sections/account/view/account-general-view';

export function AccountEditClient() {
  const userData = useSelector((state: RootState) => state.auth.userData);

  return <AccountGeneralView user={userData} />;
}
