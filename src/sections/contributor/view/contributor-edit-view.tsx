'use client';

import type { IContributorDetails, IEditContributorItem } from 'src/types/contributor';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';
import { getCatalogByParents } from 'src/providers/supabase/catalog-provider';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { ContributorCreateEditForm } from '../contributor-create-edit-form';

// ----------------------------------------------------------------------

type Props = {
  contributor?: IContributorDetails | null;
};

export async function ContributorEditView({ contributor }: Props) {
  const catalogs = await getCatalogByParents(['TIPO_APORTANTE']);
  const OPTIONS_TYPE_AFFILIATION =
    catalogs.find((item) => item.parent_activity_mnemonic == 'TIPO_APORTANTE')?.catalogs ?? [];

  console.log('attt', OPTIONS_TYPE_AFFILIATION);
  const initialValues: IEditContributorItem = {
    contributor_id: contributor?.contributor_id ?? 0,
    contributor_number: contributor?.contributor_number ?? '',
    photo: contributor?.photo ?? new File([], ''),
    contributor_dni: contributor?.contributor_dni ?? '',
    contributor_type_id: contributor?.contributor_type_id ?? 0,
    affiliation_year: contributor?.affiliation_year ?? 0,
    birth_date: contributor?.birth_date ?? '',
    residence_country_id: contributor?.residence_country_id ?? 0,
    residence_province_id: contributor?.residence_province_id ?? 0,
    residence_county_id: contributor?.residence_county_id ?? 0,
    birth_country_id: contributor?.birth_country_id ?? 0,
    birth_province_id: contributor?.birth_province_id ?? 0,
    birth_county_id: contributor?.birth_county_id ?? 0,
    first_name: contributor?.first_name ?? '',
    middle_name: contributor?.middle_name ?? '',
    last_name: contributor?.last_name ?? '',
    second_last_name: contributor?.second_last_name ?? '',
    address: contributor?.address ?? '',
    phone_number: contributor?.phone_number ?? '',
    mobile_number: contributor?.mobile_number ?? '',
    email: contributor?.email ?? '',
    user_id: contributor?.user_id ?? '',
  };

  return (
    <DashboardContent>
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

      <ContributorCreateEditForm currentContributor={initialValues!} />
    </DashboardContent>
  );
}
