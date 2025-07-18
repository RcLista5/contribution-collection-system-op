import type { GridCellParams } from '@mui/x-data-grid';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';

import { fTime, fDate } from 'src/utils/format-time';
import { Label } from 'src/components/label';

// ----------------------------------------------------------------------

type ParamsProps = {
  params: GridCellParams;
};

export function RenderCellCreatedAt({ params }: ParamsProps) {
  return (
    <Box sx={{ gap: 0.5, display: 'flex', flexDirection: 'column' }}>
      <span>{fDate(params.row.created_at)}</span>
      <Box
        component="span"
        sx={{ typography: 'caption', color: 'text.secondary' }}
      >
        {fTime(params.row.created_at)}
      </Box>
    </Box>
  );
}

export function RenderStatus({ params }: ParamsProps) {
  return (
    <Label
      variant="soft"
      color={(params.row.is_active && 'success') || (!params.row.is_active && 'error') || 'default'}
    >
      {params.row.is_active ? 'Activo' : 'Inactivo'}
    </Label>
  );
}

export function RenderLocation({ params }: ParamsProps) {
  return (
    <Stack sx={{ typography: 'body2', flex: '1 1 auto', alignItems: 'flex-start' }}>
      <Box
        component="span"
        sx={{ color: 'text.primary' }}
      >
        {params.row.country_name} {params.row.province_name} {params.row.county_name}
      </Box>
    </Stack>
  );
}

export function RenderCellUpdatedAt({ params }: ParamsProps) {
  return (
    <Box sx={{ gap: 0.5, display: 'flex', flexDirection: 'column' }}>
      <span>{fDate(params.row.updated_at)}</span>
      <Box
        component="span"
        sx={{ typography: 'caption', color: 'text.secondary' }}
      >
        {fTime(params.row.updated_at)}
      </Box>
    </Box>
  );
}

export function RenderCellUser({ params }: ParamsProps) {
  return (
    <Box sx={{ gap: 2, display: 'flex', alignItems: 'center' }}>
      <Avatar
        alt={params.row.dni}
        src={params.row.avatarUrl}
      />

      <Stack sx={{ typography: 'body2', flex: '1 1 auto', alignItems: 'flex-start' }}>
        <Box
          component="span"
          sx={{ color: 'text.primary' }}
        >
          {params.row.names} {params.row.last_names}
        </Box>
        <Box
          component="span"
          sx={{ color: 'text.disabled' }}
        >
          {params.row.email}
        </Box>
      </Stack>
    </Box>
  );
}
