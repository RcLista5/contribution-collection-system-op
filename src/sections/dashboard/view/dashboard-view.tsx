'use client';

import Grid from '@mui/material/Grid';
import { Stack } from '@mui/material';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PersonAddRoundedIcon from '@mui/icons-material/PersonAddRounded';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import {
  useContributorsSummary,
  useContributionsSummary,
  useContributionsAsambleaSummary,
  useContributionPerProvinceSummary,
} from 'src/hooks/use-dashboard';

import { DashboardContent } from 'src/layouts/dashboard';
import { SeoIllustration } from 'src/assets/illustrations';

import { LoadingScreen } from 'src/components/loading-screen';

import { useMockedUser } from 'src/auth/hooks';

import { WidgetWelcome } from '../widget-welcome';
import { WidgetContributors } from '../widget-contributors';
import { WidgetContibutions } from '../widget-contributions';
import { WidgetAreaContributions } from '../widget-area-contributions';

export function DashboardView() {
  const { user } = useMockedUser();
  const theme = useTheme();
  const router = useRouter();
  const { contributionsAsamblea } = useContributionsAsambleaSummary();
  const { contributors } = useContributorsSummary();
  const { contributions } = useContributionsSummary();
  const { contributionPerProvince, contributionPerProvinceLoading } =
    useContributionPerProvinceSummary();
  const userRoles = Array.isArray(user?.role) ? user.role : [user?.role ?? ''];
  const isAdmin = userRoles.includes('Administrador');
  if (contributionPerProvinceLoading) {
    return <LoadingScreen />;
  }

  return (
    <DashboardContent maxWidth="lg">
      <Grid
        container
        spacing={3}
      >
        <Grid
          // sx={{ px: { xs: 2, md: 25 } }}
          size={{ xs: 12, md: 12 }}
        >
          <WidgetWelcome
            title={`Bienvenido de nuevo \n ${user?.displayName ?? 'User'}`}
            description="Sistema de recaudación de aportes"
            img={<SeoIllustration hideBackground />}
            action={
              isAdmin && (
                <Stack
                  direction="row"
                  spacing={2}
                >
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => router.push(paths.dashboard.contributor.new)}
                  >
                    <PersonAddRoundedIcon />
                  </Button>

                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => router.push(paths.dashboard.contribution.new)}
                  >
                    <AttachMoneyIcon />
                  </Button>
                </Stack>
              )
            }
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <WidgetContributors
            title="Total de aportantes"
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
            title="Total de aportes asamblea último mes"
            percent={contributionsAsamblea.percent}
            total={contributionsAsamblea.total}
            chart={{
              colors: [theme.palette.error.main],
              categories: contributionsAsamblea.categories,
              series: contributionsAsamblea.series,
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <WidgetContibutions
            title="Total de aportes último mes"
            percent={contributions.percent}
            total={contributions.total}
            chart={{
              colors: [theme.palette.error.main],
              categories: contributions.categories,
              series: contributions.series,
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 12, lg: 12 }}>
          <WidgetAreaContributions
            title="Aportes por provincias en meses"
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
