'use client';

import type { IContributorItem } from 'src/types/contributor';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { ContributorCreateEditForm } from '../contributor-create-edit-form';

// ----------------------------------------------------------------------

type Props = {
  contributor?: IContributorItem;
};

export function ContributorEditView({ contributor }: Props) {
  return (
    <DashboardContent >
      <CustomBreadcrumbs
        heading="Edit"
        backHref={paths.dashboard.contributor.root}
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Contributor', href: paths.dashboard.contributor.root },
          { name: contributor?.first_name },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <ContributorCreateEditForm currentContributor={contributor} />
    </DashboardContent>
  );
}
