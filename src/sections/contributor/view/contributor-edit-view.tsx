'use client';

import type { IContributorDetails, IEditContributorItem } from 'src/types/contributor';

import { useMemo, useState, useEffect } from 'react';

import { Box, Skeleton, CircularProgress } from '@mui/material';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { ContributorCreateEditForm } from '../contributor-create-edit-form';

type Props = {
  contributor?: IContributorDetails;
};

export function ContributorEditView({ contributor }: Props) {
  // const [catalogs, setCatalogs] = useState<any[]>([]);
  const [photoFile, setPhotoFile] = useState<File>(new File([], ''));
  const [loadingPhoto, setLoadingPhoto] = useState<boolean>(!!contributor?.photo_url);

  const [contributorCopyDniFile, setContributorCopyDniFile] = useState<File>(new File([], ''));
  const [loadingContributorCopyDni, setLoadingContributorCopyDni] = useState<boolean>(
    !!contributor?.contributor_copy_dni_url
  );

  useEffect(() => {
    const fetchPhoto = async () => {
      if (contributor?.photo_url) {
        try {
          const response = await fetch(contributor.photo_url);
          const blob = await response.blob();

          if (blob.size > 0) {
            const filename = contributor.photo_url.split('/').pop() ?? 'photo.png';
            const file = new File([blob], filename, { type: blob.type });
            setPhotoFile(file);
          } else {
            console.warn('⚠️ Imagen vacía. Blob size = 0.');
          }
        } catch (error) {
          console.error('🚨 Error al cargar imagen:', error);
        } finally {
          setLoadingPhoto(false);
        }
      } else {
        setLoadingPhoto(false);
      }
    };

    fetchPhoto();
  }, [contributor?.photo_url]);

  useEffect(() => {
    const fetchContributorCopyDni = async () => {
      if (contributor?.contributor_copy_dni_url) {
        try {
          const responseContributorCopyDni = await fetch(contributor.contributor_copy_dni_url);
          const blobContributorCopyDni = await responseContributorCopyDni.blob();

          if (blobContributorCopyDni.size > 0) {
            const filename = contributor.contributor_copy_dni_url.split('/').pop() ?? 'cedula.pdf';
            const file1 = new File([blobContributorCopyDni], filename, {
              type: blobContributorCopyDni.type,
            });
            setContributorCopyDniFile(file1);
            // setValue('contributor_copy_dni', file1, { shouldValidate: true });
          } else {
            console.warn('Imagen vacía. Blob size = 0.');
          }
        } catch (error) {
          console.error('Error al cargar imagen:', error);
        } finally {
          setLoadingContributorCopyDni(false);
        }
      } else {
        setLoadingContributorCopyDni(false);
      }
    };

    fetchContributorCopyDni();
  }, [contributor?.contributor_copy_dni_url]);

  // const [loadingPhoto, setLoadingPhoto] = useState<boolean>(
  //   !!contributor?.contributor_copy_dni_url
  // );

  const initialValues = useMemo<IEditContributorItem>(
    () => ({
      contributor_id: contributor?.contributor_id ?? 0,
      contributor_number: contributor?.contributor_number ?? '',
      photo: photoFile,
      contributor_dni: contributor?.contributor_dni ?? '',
      contributor_type_id: contributor?.contributor_type_id ?? 0,
      affiliation_date: contributor?.affiliation_date ?? '',
      role_id: contributor?.role_id ?? 0,
      institution_id: contributor?.institution_id ?? 0,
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
      contributor_copy_dni: contributorCopyDniFile,
      created_at: contributor?.created_at ?? '',
      updated_at: contributor?.updated_at ?? '',
    }),
    [contributor, photoFile, contributorCopyDniFile]
  );

  // Mostrar Skeleton mientras carga la imagen
  if (loadingPhoto) {
    return (
      <DashboardContent>
        <Box sx={{ mb: 3 }}>
          <Skeleton
            variant="text"
            width={300}
            height={40}
          />
          <Skeleton
            variant="rectangular"
            height={300}
          />
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
          <CircularProgress />
        </Box>
      </DashboardContent>
    );
  }

  if (loadingContributorCopyDni) {
    return (
      <DashboardContent>
        <Box sx={{ mb: 3 }}>
          <Skeleton
            variant="text"
            width={300}
            height={40}
          />
          <Skeleton
            variant="rectangular"
            height={300}
          />
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
          <CircularProgress />
        </Box>
      </DashboardContent>
    );
  }
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Editar"
        backHref={paths.dashboard.contributor.root}
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Aportantes', href: paths.dashboard.contributor.root },
          { name: contributor?.first_name },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />
      <ContributorCreateEditForm currentContributor={initialValues!} />
    </DashboardContent>
  );
}
