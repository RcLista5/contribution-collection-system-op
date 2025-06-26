// import { useRef } from "react";

import Link from "next/link";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Breadcrumbs from "@mui/material/Breadcrumbs";
// import { useRef } from "react";

// If you have a Seo component, import it. Otherwise, define a placeholder below.
// import Seo from "src/components/Seo";
const Seo = ({ title }: { title: string }) => null;

export default function LayoutContributor() {
  // const rootRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <Seo title="Dashboard: OCUPACIÓN DE SUELO" />
      <Box
        component="main"
        // ref={rootRef}
        sx={{
          display: 'flex',
          flex: '1 1 auto',
          overflow: 'auto',
          position: 'relative',
          p: 3,
        }}
      >
        <Container maxWidth="xl" >
          <Stack spacing={4}>
            <Stack
              direction="row"
              justifyContent="space-between"
              spacing={4}
            >
              <Stack spacing={1}>
                <Typography variant="h4">Infraestructura y Vialidad </Typography>
                  <Breadcrumbs separator="›" aria-label="breadcrumb">
      <Link color="inherit" href="/">Inicio</Link>
      <Link color="inherit" href="/dashboard">Dashboard</Link>
      <Typography color="text.primary">Contributors</Typography>
    </Breadcrumbs>
                {/* <Breadcrumbs separator={<BreadcrumbsSeparator />}>
                  <Link
                    color="text.primary"
                    component={RouterLink}
                    href={paths.dashboard.index}
                    variant="subtitle2"
                  >
                    Dashboard
                  </Link>
                  <Link
                    color="text.primary"
                    component={RouterLink}
                    href={paths.dashboard.revelator.infrastructureRoads.index}
                    variant="subtitle2"
                  >
                    Vialidad - Infraestructura
                  </Link>
                  <Typography
                    color="text.secondary"
                    variant="subtitle2"
                  >
                    Listar
                  </Typography>
                </Breadcrumbs> */}
              </Stack>
              <Stack
                alignItems="center"
                direction="row"
                spacing={3}
              >
                <Button
                  // onClick={() => fetchInfrastructureRoadbyUser(user?.id)}
                  // disabled={loading}
                  variant="contained"
                  color="primary"
                  title="Actualizar"
                >
                  {/* {loading ? (
                    <CircularProgress
                      size={24}
                      color="inherit"
                    />
                  ) : (
                    <RefreshIcon />
                  )} */}
                </Button>
              </Stack>
            </Stack>

            <Card elevation={16}>
              {/* <InfrastructureRoadsListTable
                data={infrastructureRoadsbyUser ?? null}
                error={error}
                loading={loading}
              /> */}
            </Card>
          </Stack>
        </Container>
      </Box>
    </>
  );
}
