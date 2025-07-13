'use client';

import type { IContributorCard } from 'src/types/contributor';

import { useState, useEffect } from 'react';

import { Box, Skeleton, CircularProgress } from '@mui/material';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

type Props = {
  contributor: IContributorCard;
};

export function ContributorCardView({ contributor }: Props) {
  // const [catalogs, setCatalogs] = useState<any[]>([]);
  const [photoFile, setPhotoFile] = useState<File>(new File([], ''));
  const [loadingPhoto, setLoadingPhoto] = useState<boolean>(!!contributor?.photo_url);

  // // Obtener catálogos
  // useEffect(() => {
  //   getCatalogByParents(['TIPO_APORTANTE']).then(setCatalogs);
  // }, []);

  // Obtener la imagen desde photo_url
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

  // const initialValues = useMemo<IEditContributorItem>(
  //   () => ({
  //     contributor_id: contributor?.contributor_id ?? 0,
  //     contributor_number: contributor?.contributor_number ?? '',
  //     photo: photoFile,
  //     contributor_dni: contributor?.contributor_dni ?? '',
  //     contributor_type_id: contributor?.contributor_type_id ?? 0,
  //     affiliation_year: contributor?.affiliation_year ?? 0,
  //     birth_date: contributor?.birth_date ?? '',
  //     residence_country_id: contributor?.residence_country_id ?? 0,
  //     residence_province_id: contributor?.residence_province_id ?? 0,
  //     residence_county_id: contributor?.residence_county_id ?? 0,
  //     birth_country_id: contributor?.birth_country_id ?? 0,
  //     birth_province_id: contributor?.birth_province_id ?? 0,
  //     birth_county_id: contributor?.birth_county_id ?? 0,
  //     first_name: contributor?.first_name ?? '',
  //     middle_name: contributor?.middle_name ?? '',
  //     last_name: contributor?.last_name ?? '',
  //     second_last_name: contributor?.second_last_name ?? '',
  //     address: contributor?.address ?? '',
  //     phone_number: contributor?.phone_number ?? '',
  //     mobile_number: contributor?.mobile_number ?? '',
  //     email: contributor?.email ?? '',
  //     user_id: contributor?.user_id ?? '',
  //     created_at: contributor?.created_at ?? '',
  //     updated_at: contributor?.updated_at ?? '',
  //   }),
  //   [contributor, photoFile]
  // );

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

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Editar"
        backHref={paths.dashboard.contributor.root}
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Aportantes', href: paths.dashboard.contributor.root },
          { name: contributor?.name },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      {/* <ContributorCreateEditForm currentContributor={initialValues!} /> */}
      <div>
        <p>
          <strong>Ciudad:</strong> {contributor.city}
        </p>
        <p>
          <strong>Nombre:</strong> {contributor.name}
        </p>
        <p>
          <strong>DNI:</strong> {contributor.dni}
        </p>
        <p>
          <strong>Código:</strong> {contributor.code}
        </p>
        <p>
          <strong>Fecha de nacimiento:</strong> {contributor.birth_date}
        </p>
        <p>
          <strong>Tipo:</strong> {contributor.type}
        </p>
        <p>
          <strong>Organización:</strong> {contributor.name_op}
        </p>
        <p>
          <strong>Presidente:</strong> {contributor.president_name}
        </p>
        <p>
          <strong>Cargo:</strong> {contributor.president_position}
        </p>
        {contributor.photo_url && (
          <img
            src={contributor.photo_url}
            alt="Foto aportante"
          />
        )}
        {contributor.president_signature_url && (
          <img
            src={contributor.president_signature_url}
            alt="Firma presidente"
          />
        )}
      </div>
    </DashboardContent>
  );
}
