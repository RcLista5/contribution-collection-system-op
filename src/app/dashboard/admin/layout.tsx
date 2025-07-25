'use client';

import { ReactNode } from 'react';
import ProtectedRoute from 'src/components/protected-route';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <ProtectedRoute allowedRoles={['Administrador']}>{children}</ProtectedRoute>;
}
