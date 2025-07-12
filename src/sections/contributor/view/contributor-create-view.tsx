'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { ContributorCreateEditForm } from '../contributor-create-edit-form';
// ----------------------------------------------------------------------

export function ContributorCreateView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Crear un nuevo aportante"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Aportantes', href: paths.dashboard.contributor.root },
          { name: 'Crear' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <ContributorCreateEditForm />
    </DashboardContent>
  );
}
