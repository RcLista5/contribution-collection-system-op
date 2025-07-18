import type { GridCellParams } from '@mui/x-data-grid';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';

import Avatar from '@mui/material/Avatar';
import ListItemText from '@mui/material/ListItemText';
// import LinearProgress from '@mui/material/LinearProgress';

import { RouterLink } from 'src/routes/components';

import { fTime, fDate } from 'src/utils/format-time';

// ----------------------------------------------------------------------

type ParamsProps = {
  params: GridCellParams;
};

// export function RenderCellPrice({ params }: ParamsProps) {
//   return fCurrency(params.row.price);
// }

// export function RenderCellPublish({ params }: ParamsProps) {
//   return (
//     <Label
//       variant="soft"
//       color={params.row.publish === 'published' ? 'info' : 'default'}
//     >
//       {params.row.publish}
//     </Label>
//   );
// }

export function RenderCellBirthDate({ params }: ParamsProps) {
  return (
    <Box sx={{ gap: 0.5, display: 'flex', flexDirection: 'column' }}>
      <span>{fDate(params.row.birth_date)}</span>
    </Box>
  );
}

export function RenderCellAffiliationDate({ params }: ParamsProps) {
  return (
    <Box sx={{ gap: 0.5, display: 'flex', flexDirection: 'column' }}>
      <span>{fDate(params.row.affiliation_date)}</span>
    </Box>
  );
}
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

export function RenderCellContact({ params }: ParamsProps) {
  return (
    <Box sx={{ gap: 0.5, display: 'flex', flexDirection: 'column' }}>
      <span>{params.row.email}</span>
      <Box
        component="span"
        sx={{ typography: 'caption', color: 'text.secondary' }}
      >
        {params.row.mobile_number}
      </Box>
    </Box>
  );
}

export function RenderCellContributor({ params, href }: ParamsProps & { href: string }) {
  return (
    <Box
      sx={{
        py: 2,
        gap: 2,
        width: 1,
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Avatar
        alt={params.row.name}
        src={params.row.photo_url}
      />

      <ListItemText
        primary={
          <Link
            component={RouterLink}
            href={href}
            color="inherit"
          >
            {params.row.first_name} {params.row.last_name}
          </Link>
        }
        secondary={params.row.contributor_dni}
        slotProps={{
          primary: { noWrap: true },
          secondary: { sx: { color: 'text.disabled' } },
        }}
      />
    </Box>
  );
}

// export function RenderCellContributor({ params, href }: ParamsProps & { href: string }) {
//   return (
//     <Box
//       sx={{
//         py: 2,
//         gap: 2,
//         width: 1,
//         display: 'flex',
//         alignItems: 'center',
//       }}
//     >
//       <Avatar
//         alt={params.row.name}
//         src={params.row.photo_url}
//       />

//       <ListItemText
//         primary={
//           <Link
//             component={RouterLink}
//             href={href}
//             color="inherit"
//           >
//             {params.row.first_name} {params.row.last_name}
//           </Link>
//         }
//         // secondary={params.row.contributor_dni}
//         slotProps={{
//           primary: { noWrap: true },
//           secondary: { sx: { color: 'text.disabled' } },
//         }}
//       />
//     </Box>
//   );
// }
