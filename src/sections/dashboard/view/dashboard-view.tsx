'use client';

import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import {
  useUsersSummary,
  useContributorsSummary,
  useContributionsSummary,
  useTypeContributionsSummary,
  useContributionPerProvinceSummary,
} from 'src/hooks/use-dashboard';

import { _appFeatured } from 'src/_mock';
import { DashboardContent } from 'src/layouts/dashboard';
import { SeoIllustration } from 'src/assets/illustrations';

import { useMockedUser } from 'src/auth/hooks';

import { WidgetWelcome } from '../widget-welcome';
import { WidgetFeatured } from '../widget-featured';
import { AppAreaInstalled } from '../app-area-installed';
import { AppCurrentDownload } from '../app-current-download';
import { WidgetUsersSummary } from '../widget-users-summary';
import { WidgetContributorsSummary } from '../widget-contributors-summary';
import { WidgetContibutionsSummary } from '../widget-contributions-summary';

// ----------------------------------------------------------------------

export function DashboardView() {
  const { user } = useMockedUser();
  const theme = useTheme();
  const router = useRouter();
  const { users, usersLoading, usersError } = useUsersSummary();
  const { contributors, contributorsLoading, contributorsError } = useContributorsSummary();
  const { contributions, contributionsLoading, contributionsError } = useContributionsSummary();
  const { typeContributions, typeContributionsLoading, typeContributionsError } =
    useTypeContributionsSummary();
  const { contributionPerProvince, contributionPerProvinceLoading, contributionPerProvinceError } =
    useContributionPerProvinceSummary();
  // if (usersLoading) {
  //   return <div>Cargando estadísticas de usuarios...</div>;
  // }

  // if (usersError) {
  //   return (
  //     <div>
  //       Error al cargar los datos
  //       <button onClick={usersRefresh}>Reintentar</button>
  //     </div>
  //   );
  // }
  // console.log('user useUsersSummary:', users);

  // if (contributorsLoading) {
  //   return <div>Cargando estadísticas de aportantes...</div>;
  // }

  // if (contributorsError) {
  //   return (
  //     <div>
  //       Error al cargar los datos
  //       <button onClick={contributorsRefresh}>Reintentar</button>
  //     </div>
  //   );
  // }
  // console.log('contributors useContributorsSummary:', contributors);

  // if (contributionsLoading) {
  //   return <div>Cargando estadísticas de aportes...</div>;
  // }

  // if (contributionsError) {
  //   return (
  //     <div>
  //       Error al cargar los datos
  //       <button onClick={contributionsRefresh}>Reintentar</button>
  //     </div>
  //   );
  // }
  // console.log('contributions useContributionsSummary:', contributions);
  // console.log('type contributions useContributionsSummary:', typeContributions);
  // console.log(
  //   'contributionPerProvince useContributionPerProvinceSummary:',
  //   contributionPerProvince
  // );

  return (
    <DashboardContent>
      <Grid
        container
        spacing={3}
      >
        <Grid size={{ xs: 12, md: 8 }}>
          <WidgetWelcome
            title={`Bienvenido de nuevo 👋 \n ${user?.displayName ?? 'User'}`}
            description="Sistema de recaudación de aportes."
            img={<SeoIllustration hideBackground />}
            action={
              <Button
                variant="contained"
                color="primary"
                onClick={() => router.push(paths.dashboard.contribution.new)}
              >
                Ir ahora
              </Button>
            }
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <WidgetFeatured list={_appFeatured} />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <WidgetUsersSummary
            title="Total de usuarios activos"
            percent={users.percent}
            total={users.total}
            chart={{
              colors: [theme.palette.info.main],
              categories: users.categories,
              series: users.series,
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <WidgetContributorsSummary
            title="Total de aportantes activos"
            percent={contributors.percent}
            total={contributors.total}
            chart={{
              categories: contributors.categories,
              series: contributors.series,
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <WidgetContibutionsSummary
            title="Total de aportes"
            percent={contributions.percent}
            total={contributions.total}
            chart={{
              colors: [theme.palette.error.main],
              categories: contributions.categories,
              series: contributions.series,
            }}
          />
        </Grid>

        {/* <Grid size={{ xs: 12, md: 4 }}>
          <WidgetSummaryContibutions
            title="Total installed"
            percent={0.2}
            total={4876}
            chart={{
              colors: [theme.palette.info.main],
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [20, 41, 63, 33, 28, 35, 50, 46],
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <WidgetSummaryContibutions
            title="Total downloads"
            percent={-0.1}
            total={678}
            chart={{
              colors: [theme.palette.error.main],
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [18, 19, 31, 8, 16, 37, 12, 33],
            }}
          />
        </Grid> */}

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <AppCurrentDownload
            title="Recaudación de aportes"
            subheader="Desglose por tipo de aportante"
            chart={{
              series: [...typeContributions],
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 8 }}>
          <AppAreaInstalled
            title="Recaudación de aportes por provincias"
            subheader="0"
            chart={{
              categories: contributionPerProvince.categories,
              series: contributionPerProvince.series,
            }}
          />
        </Grid>

        {/* <Grid size={{ xs: 12, lg: 8 }}>
          <AppNewInvoices
            title="New Invoices"
            tableData={_appInvoices}
            headCells={[
              { id: 'id', label: 'Invoice ID' },
              { id: 'category', label: 'Category' },
              { id: 'price', label: 'Price' },
              { id: 'status', label: 'Status' },
              { id: '' },
            ]}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <AppTopRelated
            title="Related applications"
            list={_appRelated}
          />
        </Grid> */}

        {/* <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <AppTopInstalledCountries
            title="Top installed countries"
            list={_appInstalled}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <AppTopAuthors
            title="Top authors"
            list={_appAuthors}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <Box sx={{ gap: 3, display: 'flex', flexDirection: 'column' }}>
            <AppWidget
              title="Conversion"
              total={38566}
              icon="solar:user-rounded-bold"
              chart={{ series: 48 }}
            />

            <AppWidget
              title="Applications"
              total={55566}
              icon="solar:letter-bold"
              chart={{
                series: 75,
                colors: [theme.vars.palette.info.light, theme.vars.palette.info.main],
              }}
              sx={{ bgcolor: 'info.dark', [`& .${svgColorClasses.root}`]: { color: 'info.light' } }}
            />
          </Box>
        </Grid> */}
      </Grid>
    </DashboardContent>
  );
}
