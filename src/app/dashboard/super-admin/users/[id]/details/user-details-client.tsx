'use client';

import type { RootState } from 'src/store';

import { useSelector } from 'react-redux';

import { UserDetailsView } from 'src/sections/user/view/users-details-view';

export function UserDetailsClient() {
  const userData = useSelector((state: RootState) => state.user.selected);

  return <UserDetailsView currentUser={userData} />;
}
