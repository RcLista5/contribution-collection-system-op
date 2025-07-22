import type { NavSectionProps } from 'src/components/nav-section';

import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import PersonAddRoundedIcon from '@mui/icons-material/PersonAddRounded';
import AccountBoxRoundedIcon from '@mui/icons-material/AccountBoxRounded';
import ContactEmergencyRoundedIcon from '@mui/icons-material/ContactEmergencyRounded';

import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/global-config';

import { SvgColor } from 'src/components/svg-color';

const ICONS = {
  carnet: <ContactEmergencyRoundedIcon />,
  contributor: <PersonAddRoundedIcon />,
  contribution: <AttachMoneyIcon />,
  principal: <HomeRoundedIcon />,
  account: <AccountBoxRoundedIcon />,
  users: <PeopleRoundedIcon />,
  opInformation: <AccountBalanceIcon />,
};

// ----------------------------------------------------------------------

export const navData: NavSectionProps['data'] = [
  /**
   * Overview
   */
  {
    subheader: 'Principal',
    items: [
      { title: 'Inicio', path: paths.dashboard.root, icon: ICONS.principal },
      { title: 'Cuenta', path: paths.dashboard.account, icon: ICONS.account },
    ],
  },
  /**
   * Management Super Admin
   */
  {
    subheader: 'Super Administrador',
    items: [
      {
        title: 'Organización Política',
        path: paths.dashboard.opInformation.new,
        icon: ICONS.opInformation,
        children: [{ title: 'Actualizar información', path: paths.dashboard.opInformation.new }],
      },
    ],
  },
  /**
   * Management
   */
  {
    subheader: 'Administración',
    items: [
      {
        title: 'Usuarios',
        path: paths.dashboard.users.root,
        icon: ICONS.users,
        children: [
          { title: 'Listar', path: paths.dashboard.users.root },
          { title: 'Crear', path: paths.dashboard.users.new },
        ],
      },
      {
        title: 'Aportantes',
        path: paths.dashboard.contributor.root,
        icon: ICONS.contributor,
        children: [
          { title: 'Listar', path: paths.dashboard.contributor.root },
          { title: 'Create', path: paths.dashboard.contributor.new },
        ],
      },
      {
        title: 'Aportes',
        path: paths.dashboard.contribution.root,
        icon: ICONS.contribution,
        children: [
          { title: 'Listar', path: paths.dashboard.contribution.root },
          { title: 'Crear', path: paths.dashboard.contribution.new },
        ],
      },
    ],
  },
];
