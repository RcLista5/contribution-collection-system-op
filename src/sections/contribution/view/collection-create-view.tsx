'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { CollectionCreateEditForm } from '../collection-create-edit-form';
// ----------------------------------------------------------------------

export function CollectionCreateView() {
  return (
    <DashboardContent >
      <CustomBreadcrumbs
        heading="Create a new collection"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Collection', href: paths.dashboard.carnetization.root },
          { name: 'Create' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <CollectionCreateEditForm />
    </DashboardContent>
  );
}
