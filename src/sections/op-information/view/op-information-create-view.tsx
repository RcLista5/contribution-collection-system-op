'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { OpInformationCreateEditForm } from '../op-information-create-edit-form';
// ----------------------------------------------------------------------

export function OpInformationCreateView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Create a new opInformation"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'OpInformation', href: paths.dashboard.opInformation.new },
          { name: 'Create' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <OpInformationCreateEditForm />
    </DashboardContent>
  );
}
