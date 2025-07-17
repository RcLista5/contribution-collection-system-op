import type { AccountDrawerProps } from './components/account-drawer';

import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import PersonAddRoundedIcon from '@mui/icons-material/PersonAddRounded';
import PriceCheckRoundedIcon from '@mui/icons-material/PriceCheckRounded';
import AccountBoxRoundedIcon from '@mui/icons-material/AccountBoxRounded';

// ----------------------------------------------------------------------

export const _account: AccountDrawerProps['data'] = [
  { label: 'Inicio', href: '/dashboard', icon: <HomeRoundedIcon /> },
  {
    label: 'Cuenta',
    href: '/dashboard/admin/account',
    icon: <AccountBoxRoundedIcon />,
  },
  {
    label: 'Organización Política',
    href: '/dashboard/super-admin/op-information/new',
    icon: <AccountBalanceIcon />,
  },
  {
    label: 'Aportantes',
    href: '/dashboard/admin/contributor',
    icon: <PersonAddRoundedIcon />,
  },
  {
    label: 'Aportes',
    href: '/dashboard/admin/contribution',
    icon: <PriceCheckRoundedIcon />,
  },
];
