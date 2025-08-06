'use client';

import type { ICollectionDetails } from 'src/types/collection';

import dayjs from 'dayjs';
import { useBoolean } from 'minimal-shared/hooks';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Collapse from '@mui/material/Collapse';
import CardHeader from '@mui/material/CardHeader';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { useContributorById } from 'src/hooks/use-cotributors';

import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';
import { AnimateBorder } from 'src/components/animate';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

type Props = {
  collectionData: ICollectionDetails;
};

export function CollectionDetailsView({ collectionData }: Readonly<Props>) {
  const openContributor = useBoolean(true);
  const openCollection = useBoolean(true);
  const { data: contributorDetail } = useContributorById(collectionData?.contributor.id ?? 0);
  const collection: ICollectionDetails = collectionData;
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
      sx={{ mb: 2, p: '6px', width: 96, height: 96, borderRadius: '50%' }}
      slotProps={{
        primaryBorder: { size: 120, sx: { color: 'primary.main' } },
      }}
    >
      <Avatar
        src={collection?.contributor?.photo_url}
        alt={collection?.contributor?.full_name}
        sx={{ width: 1, height: 1 }}
      >
        {collection?.contributor?.full_name?.charAt(0).toUpperCase()}
      </Avatar>
    </AnimateBorder>
  );

  // Removed local dayjs function to avoid conflict with imported dayjs

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Ver"
        backHref={paths.dashboard.contribution.root}
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Aportes', href: paths.dashboard.contribution.root },
          { name: collection?.reference_crca?.toString() },
        ]}
        action={
          <Button
            component={RouterLink}
            href={paths.dashboard.contribution.edit(String(collection.id))}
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
          'Datos del aportante',
          openContributor,
          <Grid
            container
            spacing={2}
            sx={{ width: '100%' }}
          >
            <Grid size={{ xs: 12, md: 3 }}>{renderAvatar()}</Grid>

            <Grid size={{ xs: 12, md: 8 }}>
              <Box
                sx={{
                  rowGap: 2,
                  columnGap: 2,
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
                }}
              >
                <Item
                  label="Nombres completos"
                  value={
                    (contributorDetail?.first_name || '-') +
                    ' ' +
                    (contributorDetail?.middle_name || '-') +
                    ' ' +
                    (contributorDetail?.last_name || '-') +
                    ' ' +
                    (contributorDetail?.second_last_name || '-')
                  }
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
                  label="DNI del aportante"
                  value={contributorDetail?.contributor_dni}
                />
                <Item
                  label="Fecha de registro"
                  value={
                    contributorDetail?.affiliation_date
                      ? dayjs(contributorDetail.affiliation_date).format('DD/MM/YYYY')
                      : '-'
                  }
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
                  label="Institución"
                  value={contributorDetail?.institution_description}
                />
                <Item
                  label="Cargo"
                  value={contributorDetail?.role_description}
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
                  label="Teléfono móvil"
                  value={contributorDetail?.mobile_number}
                />
                <Item
                  label="Correo electrónico"
                  value={contributorDetail?.email}
                />
              </Box>
            </Grid>
          </Grid>
        )}

        {renderSection(
          'Datos del aporte',
          openCollection,
          <Grid
            container
            spacing={2}
            sx={{ width: '100%' }}
          >
            <Grid size={{ xs: 12 }}>
              <Box
                sx={{
                  rowGap: 2,
                  columnGap: 2,
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' },
                }}
              >
                <Item
                  label="Numero de aporte"
                  value={collection?.contribution_number ?? 'No especificado'}
                />
                <Item
                  label="Fecha del aporte"
                  value={collection?.collection_date}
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
                  label="Banco"
                  value={collection?.bank ?? 'No especificado'}
                />
                <Item
                  label="Numero de cuenta"
                  value={collection?.account_number ?? 'No especificado'}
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
                  label="Numero de depósito"
                  value={collection?.deposit_number ?? 'No especificado'}
                />
                <Item
                  label="Link de depósito"
                  value={collection?.link_deposit ?? 'No especificado'}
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
                  label="Número de ingreso"
                  value={collection?.reference_crca ?? 'No especificado'}
                />
                <Item
                  label="Número de CRCA"
                  value={collection?.reference_crca ?? 'No especificado'}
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
                  label="Tipo de pago"
                  value={collection?.payment_type ?? 'No especificado'}
                />
                <Item
                  label="Valor del aporte"
                  value={`$ ${collection?.contribution_amount ?? 0}`}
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
                  label="Tipo de aporte"
                  value={collection?.contribution_type ?? 'No especificado'}
                />
                <Item
                  label="Institución"
                  value={collection?.institution ?? 'No especificado'}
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
                  label="Actividad económica"
                  value={collection?.economic_activity ?? 'No especificado'}
                />
                <Item
                  label="Cargo"
                  value={collection?.role ?? 'No especificado'}
                />
              </Box>
            </Grid>
          </Grid>
        )}
      </Stack>
    </DashboardContent>
  );
}
