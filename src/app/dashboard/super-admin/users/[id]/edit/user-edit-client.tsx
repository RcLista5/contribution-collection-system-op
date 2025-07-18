'use client';

import type { RootState } from 'src/store';

import { useSelector } from 'react-redux';

import { UserEditView } from 'src/sections/user/view/users-edit-view';

export function UserEditClient() {
  const userData = useSelector((state: RootState) => state.user.selected);

  return <UserEditView currentUser={userData} />;
}
