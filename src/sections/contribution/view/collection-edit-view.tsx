'use client';

import type { ICollectionItem } from 'src/types/collection';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { CollectionCreateEditForm } from '../collection-create-edit-form';

// ----------------------------------------------------------------------

type Props = {
  collection?: ICollectionItem;
};

export function CollectionEditView({ collection }: Props) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Edit"
        backHref={paths.dashboard.contribution.root}
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Collection', href: paths.dashboard.contribution.root },
          { name: collection?.name },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <CollectionCreateEditForm currentCollection={collection} />
    </DashboardContent>
  );
}
