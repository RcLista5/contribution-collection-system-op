import type { AccountDrawerProps } from './components/account-drawer';

import AccountBalanceIcon from '@mui/icons-material/AccountBalance';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export const _account: AccountDrawerProps['data'] = [
  { label: 'Inicio', href: '/dashboard', icon: <Iconify icon="solar:home-angle-bold-duotone" /> },
  {
    label: 'Cuenta',
    href: '/dashboard/admin/account',
    icon: <Iconify icon="custom:profile-duotone" />,
  },
  {
    label: 'Organización Política',
    href: '/dashboard/super-admin/op-information/new',
    icon: <AccountBalanceIcon />,
  },
  {
    label: 'Carnetización',
    href: '/dashboard/admin/carnetization',
    icon: <Iconify icon="solar:notes-bold-duotone" />,
  },
  {
    label: 'Aportantes',
    href: '/dashboard/admin/contributor',
    icon: <Iconify icon="solar:user-plus-bold" />,
  },
  {
    label: 'Aportes',
    href: '/dashboard/admin/contribution',
    icon: <Iconify icon="solar:wad-of-money-bold" />,
  },
];
