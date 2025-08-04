'use client';

import type { RootState } from 'src/store';

import { useSelector } from 'react-redux';

export function useMockedUser() {
  const user = useSelector((state: RootState) => state.auth.user);

  return { user };
}
