'use client';

import type { ReactNode } from 'react';
import type { RootState } from 'src/store';

import { useEffect } from 'react';
import { useSelector } from 'react-redux';

import { useRouter } from 'src/routes/hooks';

export default function ProtectedRoute({
  children,
  allowedRoles,
}: {
  children: React.ReactNode;
  allowedRoles: string[];
}) {
  const router = useRouter();
  const user = useSelector((state: RootState) => state.auth.userData);
  useEffect(() => {
    if (!user || !allowedRoles.includes(user.user_type_name)) {
      router.replace('/not-authorized');
    }
  }, [user, allowedRoles, router]);

  if (!user || !allowedRoles.includes(user.user_type_name)) {
    return null;
  }

  return <>{children}</>;
}
