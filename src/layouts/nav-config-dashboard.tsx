import type { NavSectionProps } from 'src/components/nav-section';

import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import ArticleRoundedIcon from '@mui/icons-material/ArticleRounded';
import PersonAddRoundedIcon from '@mui/icons-material/PersonAddRounded';
import AccountBoxRoundedIcon from '@mui/icons-material/AccountBoxRounded';
import ContactEmergencyRoundedIcon from '@mui/icons-material/ContactEmergencyRounded';

import { paths } from 'src/routes/paths';

const ICONS = {
  carnet: <ContactEmergencyRoundedIcon />,
  contributor: <PersonAddRoundedIcon />,
  contribution: <AttachMoneyIcon />,
  principal: <HomeRoundedIcon />,
  account: <AccountBoxRoundedIcon />,
  users: <PeopleRoundedIcon />,
  reports: <ArticleRoundedIcon />,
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
      {
        title: 'Reportes',
        path: paths.dashboard.reports.contributorsRole,
        icon: ICONS.reports,
        children: [
          { title: 'Aportantes por cargo', path: paths.dashboard.reports.contributorsRole },
        ],
      },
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
        allowedRoles: 'Super Administrador',
        children: [{ title: 'Actualizar información', path: paths.dashboard.opInformation.new }],
      },
      {
        title: 'Usuarios',
        path: paths.dashboard.users.root,
        icon: ICONS.users,
        allowedRoles: 'Super Administrador',
        children: [
          { title: 'Listar', path: paths.dashboard.users.root },
          { title: 'Crear', path: paths.dashboard.users.new },
        ],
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
        title: 'Aportantes',
        path: paths.dashboard.contributor.root,
        icon: ICONS.contributor,
        allowedRoles: 'Administrador',
        children: [
          { title: 'Listar', path: paths.dashboard.contributor.root },
          { title: 'Crear', path: paths.dashboard.contributor.new },
        ],
      },
      {
        title: 'Aportes',
        path: paths.dashboard.contribution.root,
        icon: ICONS.contribution,
        allowedRoles: 'Administrador',
        children: [
          { title: 'Listar', path: paths.dashboard.contribution.root },
          { title: 'Crear', path: paths.dashboard.contribution.new },
        ],
      },
    ],
  },
];
