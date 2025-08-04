import type { AccountDrawerProps } from './components/account-drawer';

import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import Person2RoundedIcon from '@mui/icons-material/Person2Rounded';
import PersonAddRoundedIcon from '@mui/icons-material/PersonAddRounded';
import AccountBoxRoundedIcon from '@mui/icons-material/AccountBoxRounded';

// const ICONS = {
//   contribution: <SvgColor src={`${CONFIG.assetsDir}/assets/icons/navbar/ic-invoice.svg`} />,
// };
// ----------------------------------------------------------------------

export const _SUPERADMIN: AccountDrawerProps['data'] = [
  { label: 'Inicio', href: '/dashboard', icon: <HomeRoundedIcon /> },
  {
    label: 'Cuenta',
    href: '/dashboard/account',
    icon: <AccountBoxRoundedIcon />,
  },
  {
    label: 'Usuarios',
    href: '/dashboard/super-admin/users',
    icon: <Person2RoundedIcon />,
  },
  {
    label: 'Organización Política',
    href: '/dashboard/super-admin/op-information/new',
    icon: <AccountBalanceIcon />,
  },
];

export const _ADMIN: AccountDrawerProps['data'] = [
  { label: 'Inicio', href: '/dashboard', icon: <HomeRoundedIcon /> },
  {
    label: 'Cuenta',
    href: '/dashboard/account',
    icon: <AccountBoxRoundedIcon />,
  },
  {
    label: 'Aportantes',
    href: '/dashboard/admin/contributor',
    icon: <PersonAddRoundedIcon />,
  },
  {
    label: 'Aportes',
    href: '/dashboard/admin/contribution',
    icon: <AttachMoneyIcon />,
  },
];
