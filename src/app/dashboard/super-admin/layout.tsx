'use client';

import type { ReactNode } from 'react';

import ProtectedRoute from 'src/components/protected-route';

export default function SuperAdminLayout({ children }: { children: ReactNode }) {
  return <ProtectedRoute allowedRoles={['Super Administrador']}>{children}</ProtectedRoute>;
}
