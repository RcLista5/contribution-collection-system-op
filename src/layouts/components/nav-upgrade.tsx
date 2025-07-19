import type { BoxProps } from '@mui/material/Box';
import type { RootState } from 'src/store';

import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import { Divider } from '@mui/material';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/global-config';

import { Label } from 'src/components/label';

import { useSelector } from 'react-redux';

// ----------------------------------------------------------------------

export function NavUpgrade({ sx, ...other }: BoxProps) {
  const user = useSelector((state: RootState) => state.auth.userData);

  return (
    <Box
      sx={[{ px: 2, py: 5, textAlign: 'center' }, ...(Array.isArray(sx) ? sx : [sx])]}
      {...other}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', flexDirection: 'column', py: 2 }}>
        <Box sx={{ position: 'relative' }}>
          <Avatar
            src={user?.avatar}
            alt={user?.id}
            sx={{ width: 48, height: 48 }}
          >
            {(user?.names?.charAt(0)?.toUpperCase() ?? '') +
              (user?.last_names?.charAt(0)?.toUpperCase() ?? '')}
          </Avatar>
        </Box>

        <Box sx={{ mb: 2, mt: 1.5, width: 1 }}>
          <Typography
            variant="subtitle2"
            noWrap
            sx={{ mb: 1, color: 'var(--layout-nav-text-primary-color)' }}
          >
            {user?.names} {user?.last_names}
          </Typography>

          <Typography
            variant="body1"
            noWrap
            sx={{ color: 'var(--layout-nav-text-disabled-color)' }}
          >
            {user?.user_type_name}
          </Typography>
          <Typography
            variant="body2"
            noWrap
            sx={{ color: 'var(--layout-nav-text-disabled-color)' }}
          >
            {user?.email}
          </Typography>
        </Box>
      </Box>
      <Divider />
      <Typography
        variant="body2"
        noWrap
        padding={2}
        sx={{ color: 'var(--layout-nav-text-disabled-color)' }}
      >
        Desarrollado por: <Label color="primary">SPLENDER CODE</Label>
      </Typography>
      <Button
        variant="outlined"
        color="primary"
        href={paths.splenderCode}
        target="_blank"
        rel="noopener noreferrer"
      >
        Acerca de nosotros
      </Button>
    </Box>
  );
}

// ----------------------------------------------------------------------

export function UpgradeBlock({ sx, ...other }: BoxProps) {
  return (
    <Box
      sx={[
        (theme) => ({
          ...theme.mixins.bgGradient({
            images: [
              `linear-gradient(135deg, ${varAlpha(theme.vars.palette.error.lightChannel, 0.92)}, ${varAlpha(theme.vars.palette.secondary.darkChannel, 0.92)})`,
              `url(${CONFIG.assetsDir}/assets/background/background-7.webp)`,
            ],
          }),
          px: 3,
          py: 4,
          borderRadius: 2,
          position: 'relative',
        }),
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...other}
    />
  );
}
