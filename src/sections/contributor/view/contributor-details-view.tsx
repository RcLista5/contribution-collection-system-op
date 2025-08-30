'use client';

import type { ICatalogs } from 'src/types/catalog';
import type { IContributorDetails } from 'src/types/contributor';
import type { ICounty, ICountry, IProvince } from 'src/types/countries';

import { useState, useEffect } from 'react';
import { useBoolean } from 'minimal-shared/hooks';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Collapse from '@mui/material/Collapse';
import { Avatar, Button } from '@mui/material';
import CardHeader from '@mui/material/CardHeader';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { fDate } from 'src/utils/format-time';

import { getCountries } from 'src/_mock/_countries';
import { DashboardContent } from 'src/layouts/dashboard';
import { getCountiesByProvinceId } from 'src/_mock/_counties';
import { getProvincesByCountryId } from 'src/_mock/_provinces';
import { getCatalogByParents } from 'src/providers/supabase/catalog-provider';

import { Iconify } from 'src/components/iconify';
import { AnimateBorder } from 'src/components/animate';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

interface Props {
  contributor: IContributorDetails;
}

export default function ContributorDetailsView({ contributor }: Props) {
  const openPersonal = useBoolean(true);
  const openAffiliation = useBoolean(true);
  const openInstitution = useBoolean(true);
  const openBirth = useBoolean(true);
  const openResidence = useBoolean(true);
  const openContact = useBoolean(true);
  const openObservation = useBoolean(true);
  const [countries, setCountries] = useState<ICountry[]>([]);
  const [catalogs, setCatalogs] = useState<ICatalogs[]>([]);
  const [provinces, setProvinces] = useState<IProvince[]>([]);
  const [counties, setCounties] = useState<ICounty[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const catalogsData = await getCatalogByParents([
        'TIPO_APORTANTE',
        'EMPRESA_INSTITUCION',
        'CARGOS',
      ]);
      setCatalogs(catalogsData);

      const countriesData = await getCountries();
      setCountries(countriesData);

      const birthProvinces = await getProvincesByCountryId(contributor.birth_country_id);
      const residenceProvinces = await getProvincesByCountryId(contributor.residence_country_id);

      setProvinces([...birthProvinces, ...residenceProvinces]);
      const birthCounties = await getCountiesByProvinceId(contributor.birth_province_id);
      const residenceCounties = await getCountiesByProvinceId(contributor.residence_province_id);

      setCounties([...birthCounties, ...residenceCounties]);
    };

    fetchData();
  }, [
    contributor.birth_country_id,
    contributor.residence_country_id,
    contributor.birth_province_id,
    contributor.residence_province_id,
  ]);

  const getCatalogName = (catalogId?: number) =>
    catalogs.flatMap((c) => c.catalogs).find((c) => c.catalog_id === catalogId)?.activity_name ||
    '-';

  const getCountryName = (countryId?: number) =>
    countries.find((c) => c.country_id === countryId)?.name || '-';

  const getProvinceName = (provinceId?: number) =>
    provinces.find((p) => p.province_id === provinceId)?.name || '-';

  const getCountyName = (countyId?: number) =>
    counties.find((c) => c.county_id === countyId)?.name || '-';

  const renderCollapseButton = (value: boolean, onToggle: () => void) => (
    <IconButton onClick={onToggle}>
      <Iconify icon={value ? 'eva:arrow-ios-downward-fill' : 'eva:arrow-ios-forward-fill'} />
    </IconButton>
  );

  const Item = ({ label, value }: { label: string; value?: string | number }) => (
    <Box>
      <Typography
        variant="caption"
        color="text.secondary"
      >
        {label}
      </Typography>
      <Typography variant="body1">{value || '-'}</Typography>
    </Box>
  );

  const renderSection = (title: string, open: any, children: React.ReactNode) => (
    <Card>
      <CardHeader
        title={title}
        action={renderCollapseButton(open.value, open.onToggle)}
      />
      <Collapse in={open.value}>
        <Divider />
        <Box sx={{ p: 3 }}>{children}</Box>
      </Collapse>
    </Card>
  );

  const renderAvatar = () => (
    <AnimateBorder
      sx={{ mb: 2, p: '4px', width: 96, height: 96, borderRadius: '50%' }}
      slotProps={{
        primaryBorder: { size: 120, sx: { color: 'primary.main' } },
      }}
    >
      <Avatar
        src={contributor?.photo_url}
        alt={contributor?.first_name}
        sx={{ width: 1, height: 1 }}
      >
        {contributor?.first_name?.charAt(0).toUpperCase()}
      </Avatar>
    </AnimateBorder>
  );

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Ver"
        backHref={paths.dashboard.contributor.root}
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Aportantes', href: paths.dashboard.contributor.root },
          { name: contributor?.first_name + ' ' + contributor?.last_name },
        ]}
        action={
          <Button
            component={RouterLink}
            href={paths.dashboard.contributor.edit(String(contributor.contributor_id))}
            variant="contained"
            startIcon={<Iconify icon="solar:pen-bold" />}
          >
            Editar
          </Button>
        }
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <Stack spacing={3}>
        {renderSection(
          'Datos personales',
          openPersonal,
          <Grid
            container
            spacing={2}
            sx={{ width: '100%' }}
          >
            <Grid size={{ xs: 12, md: 3 }}>
              <Typography
                variant="caption"
                color="text.secondary"
                textAlign="center"
                sx={{ width: '100%', padding: '0 0 15px 35px !important', lineHeight: '2.5' }}
              >
                Foto
              </Typography>
              <Box
                sx={{
                  width: '100%',
                }}
              >
                {contributor.photo_url ? (
                  renderAvatar()
                ) : (
                  <Typography variant="body1">-</Typography>
                )}
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 9 }}>
              <Box
                sx={{
                  rowGap: 2,
                  columnGap: 1,
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
                }}
              >
                <Item
                  label="DNI del aportante"
                  value={contributor.contributor_dni}
                />
              </Box>
              <Box
                sx={{
                  rowGap: 2,
                  columnGap: 2,
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
                }}
              >
                <Item
                  label="Primer nombre"
                  value={contributor.first_name}
                />
                <Item
                  label="Segundo nombre"
                  value={contributor.middle_name}
                />
                <Item
                  label="Primer apellido"
                  value={contributor.last_name}
                />
                <Item
                  label="Segundo apellido"
                  value={contributor.second_last_name}
                />
              </Box>
            </Grid>
          </Grid>
        )}

        {renderSection(
          'Datos adherencia',
          openAffiliation,
          <Grid
            container
            spacing={2}
          >
            <Grid size={{ xs: 12, md: 12 }}>
              <Box
                sx={{
                  rowGap: 2,
                  columnGap: 2,
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: 'repeat(1, 1fr)',
                    sm: 'repeat(2, 1fr)',
                    // md: 'repeat(3, 1fr)',
                  },
                }}
              >
                <Item
                  label="Código"
                  value={contributor.contributor_number}
                />
                <Item
                  label="Tipo de aportante"
                  value={getCatalogName(contributor.contributor_type_id)}
                />
                <Item
                  label="Fecha de registro"
                  value={fDate(contributor.affiliation_date)}
                />
              </Box>
            </Grid>
          </Grid>
        )}

        {renderSection(
          'Datos de la institución',
          openInstitution,
          <Grid
            container
            spacing={2}
          >
            <Grid size={{ xs: 12, md: 12 }}>
              <Box
                sx={{
                  rowGap: 2,
                  columnGap: 2,
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: 'repeat(1, 1fr)',
                    sm: 'repeat(2, 1fr)',
                    // md: 'repeat(3, 1fr)',
                  },
                }}
              >
                <Item
                  label="Institución"
                  value={getCatalogName(contributor.institution_id)}
                />
                <Item
                  label="Cargo"
                  value={getCatalogName(contributor.role_id)}
                />
              </Box>
            </Grid>
          </Grid>
        )}

        {renderSection(
          'Datos de nacimiento',
          openBirth,
          <Grid
            container
            spacing={2}
          >
            <Grid size={{ xs: 12, md: 12 }}>
              <Box
                sx={{
                  rowGap: 2,
                  columnGap: 2,
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
                }}
              >
                <Item
                  label="Fecha de nacimiento"
                  value={fDate(contributor.birth_date)}
                />
                <Item
                  label="País de nacimiento"
                  value={getCountryName(contributor.birth_country_id)}
                />
                <Item
                  label="Provincia de nacimiento"
                  value={getProvinceName(contributor.birth_province_id)}
                />
                <Item
                  label="Cantón de nacimiento"
                  value={getCountyName(contributor.birth_county_id)}
                />
              </Box>
            </Grid>
          </Grid>
        )}

        {renderSection(
          'Datos de residencia',
          openResidence,
          <Grid
            container
            spacing={2}
          >
            <Grid size={{ xs: 12, md: 12 }}>
              <Box
                sx={{
                  rowGap: 2,
                  columnGap: 2,
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
                }}
              >
                <Item
                  label="País de residencia"
                  value={getCountryName(contributor.residence_country_id)}
                />
                <Item
                  label="Provincia de residencia"
                  value={getProvinceName(contributor.residence_province_id)}
                />
                <Item
                  label="Cantón de residencia"
                  value={getCountyName(contributor.residence_county_id)}
                />
              </Box>
            </Grid>
          </Grid>
        )}

        {renderSection(
          'Datos de contacto',
          openContact,
          <Grid
            container
            spacing={2}
          >
            <Grid size={{ xs: 12, md: 12 }}>
              <Box
                sx={{
                  rowGap: 2,
                  columnGap: 2,
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
                }}
              >
                <Item
                  label="Dirección"
                  value={contributor.address}
                />
                <Item
                  label="Número de teléfono"
                  value={contributor.phone_number}
                />
                <Item
                  label="Número de celular"
                  value={contributor.mobile_number}
                />
                <Item
                  label="Correo electrónico"
                  value={contributor.email}
                />
              </Box>
            </Grid>
          </Grid>
        )}
        {renderSection(
          'Observaciones',
          openObservation,
          <Grid
            container
            spacing={2}
          >
            <Grid size={{ xs: 12, md: 12 }}>
              <Item
                label="Observaciones"
                value={contributor.observation}
              />
            </Grid>
          </Grid>
        )}
      </Stack>
    </DashboardContent>
  );
}
