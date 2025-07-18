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

import { LoadingScreen } from 'src/components/loading-screen';

import { useMockedUser } from 'src/auth/hooks';

import { WidgetUsers } from '../widget-users';
import { WidgetWelcome } from '../widget-welcome';
import { WidgetFeatured } from '../widget-featured';
import { WidgetContributors } from '../widget-contributors';
import { WidgetContibutions } from '../widget-contributions';
import { WidgetAreaContributions } from '../widget-area-contributions';
import { WidgetContributionsPerType } from '../widget-contributions-per-type';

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

  if (contributionPerProvinceLoading) {
    return <LoadingScreen />;
    // return <div>Cargando estadísticas de provincias...</div>;
  }

  // if (contributionPerProvinceError) {
  //   return (
  //     <div>
  //       Error al cargar los datos
  //       <button onClick={contributionsRefresh}>Reintentar</button>
  //     </div>
  //   );
  // }
  console.log(
    'contributionPerProvince useContributionPerProvinceSummary:',
    contributionPerProvince
  );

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
          <WidgetUsers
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
          <WidgetContributors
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
          <WidgetContibutions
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

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <WidgetContributionsPerType
            title="Recaudación de aportes"
            subheader="Desglose por tipo de aportante"
            chart={{
              series: [...typeContributions],
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 8 }}>
          <WidgetAreaContributions
            title="Recaudación de aportes por provincias"
            subheader="0"
            chart={{
              categories: contributionPerProvince.categories,
              series: contributionPerProvince.series,
            }}
          />
        </Grid>
      </Grid>
    </DashboardContent>
  );
}
