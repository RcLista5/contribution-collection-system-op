'use client';

import type { IContributorItem } from 'src/types/contributor';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';
import { getCatalogByParents } from 'src/providers/supabase/catalog-provider';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { ContributorCreateEditForm } from '../contributor-create-edit-form';

// ----------------------------------------------------------------------

type Props = {
  contributor?: IContributorItem;
};

export async function ContributorEditView({ contributor }: Props) {
  const catalogs = await getCatalogByParents(['TIPO_APORTANTE']);
const OPTIONS_TYPE_AFFILIATION = catalogs.find((item) => item.parent_activity_mnemonic =='TIPO_APORTANTE')?.catalogs ?? [];

console.log("attt",OPTIONS_TYPE_AFFILIATION)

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
