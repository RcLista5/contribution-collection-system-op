'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { ReportsDetails } from '../contributor-role-details';

// ----------------------------------------------------------------------

export function ReportsDetailsView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Reportes"
        backHref={paths.dashboard.reports.contributorsRole}
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Reportes', href: paths.dashboard.reports.contributorsRole },
          { name: 'Reporte de aportantes por rol' },
        ]}
        sx={{ mb: 3 }}
      />

      <ReportsDetails />
    </DashboardContent>
  );
}
