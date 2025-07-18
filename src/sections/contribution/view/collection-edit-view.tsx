'use client';

import type { ICollectionDetails } from 'src/types/collection';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { CollectionCreateEditForm } from '../collection-create-edit-form';

// ----------------------------------------------------------------------

type Props = {
  collection?: ICollectionDetails;
};

export function CollectionEditView({ collection }: Props) {
  console.log('CollectionEditView', collection);
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Editar aporte"
        backHref={paths.dashboard.contribution.root}
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Aportes', href: paths.dashboard.contribution.root },
          { name: 'Editar aporte' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      {collection && <CollectionCreateEditForm currentCollection={collection} />}
    </DashboardContent>
  );
}
