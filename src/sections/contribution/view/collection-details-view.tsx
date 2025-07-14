'use client';

import type { ICollectionDetails } from 'src/types/collection';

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
  collection?: ICollectionDetails;
};

export function CollectionDetailsView({ collection }: Readonly<Props>) {
  const openContributor = useBoolean(true);
  const openCollection = useBoolean(true);
  console.log('Collection Details View', collection);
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

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Ver"
        backHref={paths.dashboard.contribution.root}
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Aportantes', href: paths.dashboard.contribution.root },
          { name: 'Detalles' },
        ]}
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
            <Grid size={{ xs: 12, md: 3 }}>
              <Box
                sx={{
                  textAlign: 'center',
                  position: 'relative',
                  width: '100%',
                }}
              >
                {renderAvatar()}
              </Box>
            </Grid>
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
                  value={collection?.contributor?.full_name}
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
                  value={collection?.contributor?.dni}
                />
                <Item
                  label="Año de afiliación"
                  value={collection?.contributor?.affiliation_year}
                />
              </Box>
            </Grid>
          </Grid>
        )}
      </Stack>
      <Stack spacing={3}>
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
                  label="Nombres completos"
                  value={collection?.contributor?.full_name}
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
                  value={collection?.contributor?.dni}
                />
                <Item
                  label="Año de afiliación"
                  value={collection?.contributor?.affiliation_year}
                />
              </Box>
            </Grid>
          </Grid>
        )}
      </Stack>
    </DashboardContent>
  );
}
