'use client';

import type { IUpdateAdmin } from 'src/types/users';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { UserEditForm } from '../users-edit-form';

// ----------------------------------------------------------------------

type Props = {
  currentUser: IUpdateAdmin;
};

export function UserEditView({ currentUser }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Editar usuario"
        backHref={paths.dashboard.users.root}
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Usuarios', href: paths.dashboard.users.root },
          { name: currentUser.names + ' ' + currentUser.last_names || 'Editar usuario' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <UserEditForm currentUser={currentUser} />
    </DashboardContent>
  );
}
