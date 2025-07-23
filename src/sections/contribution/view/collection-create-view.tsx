'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { CollectionCreateEditForm } from '../collection-create-edit-form';
// ----------------------------------------------------------------------

export function CollectionCreateView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Crear un nuevo aporte"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Aportes', href: paths.dashboard.contribution.root },
          { name: 'Crear' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <CollectionCreateEditForm currentCollection={undefined as any} />
    </DashboardContent>
  );
}
