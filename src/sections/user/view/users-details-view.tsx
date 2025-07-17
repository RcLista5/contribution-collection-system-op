'use client';

import type { IAdminDetails } from 'src/types/users';

import { useBoolean } from 'minimal-shared/hooks';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';
import { AnimateBorder } from 'src/components/animate';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

// import { paths } from 'src/routes/paths';

// import { PRODUCT_PUBLISH_OPTIONS } from 'src/_mock';

// import { CollectionDetailsReview } from '../collection-details-review';
// import { CollectionDetailsSummary } from '../collection-details-summary';
// import { CollectionDetailsToolbar } from '../collection-details-toolbar';
// import { CollectionDetailsCarousel } from '../collection-details-carousel';
// import { CollectionDetailsDescription } from '../collection-details-description';

type Props = {
  currentUser: IAdminDetails;
};

export function UserDetailsView({ currentUser }: Readonly<Props>) {
  const openPrincipal = useBoolean(true);
  const openSecondary = useBoolean(true);
  const user: IAdminDetails = currentUser;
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
        src={user?.avatar}
        alt={user?.names + ' ' + user?.last_names}
        sx={{ width: 1, height: 1 }}
      >
        {user?.names?.charAt(0).toUpperCase() + ' ' + user?.last_names?.charAt(0).toUpperCase}
      </Avatar>
    </AnimateBorder>
  );

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Ver"
        backHref={paths.dashboard.contribution.root}
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Aportantes', href: paths.dashboard.contribution.root },
          { name: currentUser.names + ' ' + currentUser.last_names || 'Detalles del usuario' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />
      <Stack spacing={3}>
        {renderSection(
          'Datos principales',
          openPrincipal,
          <Grid
            container
            spacing={2}
            sx={{ width: '100%' }}
          >
            <Grid size={{ xs: 12, md: 3 }}>{renderAvatar()}</Grid>
            <Grid size={{ xs: 12, md: 9 }}>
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
                  value={user?.names + ' ' + user?.last_names}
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
                  label="DNI"
                  value={user?.dni}
                />
                <Item
                  label="Año de afiliación"
                  value={user?.dni}
                />
              </Box>
            </Grid>
          </Grid>
        )}

        {renderSection(
          'Datos generales',
          openSecondary,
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
                  label="Fecha del aporte"
                  value={collection?.collection_date}
                />
                <Item
                  label="Tipo de pago"
                  value={collection?.payment_type_name ?? 'No especificado'}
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
                  label="Número de ingreso"
                  value={collection?.reference_cing ?? 'No especificado'}
                />
                <Item
                  label="Valor del aporte"
                  value={collection?.contribution_amount ?? 0}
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
                  value={collection?.contribution_type_name ?? 'No especificado'}
                />
                <Item
                  label="Institución"
                  value={collection?.institution_name ?? 'No especificado'}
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
                  value={collection?.economic_activity_name ?? 'No especificado'}
                />
                <Item
                  label="Cargo"
                  value={collection?.role_name ?? 'No especificado'}
                />
              </Box>
            </Grid>
          </Grid>
        )}
      </Stack>
    </DashboardContent>
  );
}
