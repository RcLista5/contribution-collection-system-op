'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { UserCreateForm } from '../users-create-form';
// ----------------------------------------------------------------------

export function UserCreateView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Crear usuario"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Usuarios', href: paths.dashboard.users.root },
          { name: 'Crear usuario' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <UserCreateForm />
    </DashboardContent>
  );
}
