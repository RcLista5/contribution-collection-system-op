import type { AccountDrawerProps } from './components/account-drawer';

import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import PersonAddRoundedIcon from '@mui/icons-material/PersonAddRounded';
import AccountBoxRoundedIcon from '@mui/icons-material/AccountBoxRounded';

import { CONFIG } from 'src/global-config';

import { SvgColor } from 'src/components/svg-color';

const ICONS = {
  contribution: <SvgColor src={`${CONFIG.assetsDir}/assets/icons/navbar/ic-invoice.svg`} />,
};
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
    icon: ICONS.contribution,
  },
];
