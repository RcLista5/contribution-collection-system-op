import type { NavSectionProps } from 'src/components/nav-section';

import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import PersonAddRoundedIcon from '@mui/icons-material/PersonAddRounded';
import PriceCheckRoundedIcon from '@mui/icons-material/PriceCheckRounded';
import AccountBoxRoundedIcon from '@mui/icons-material/AccountBoxRounded';
import ContactEmergencyRoundedIcon from '@mui/icons-material/ContactEmergencyRounded';

import { paths } from 'src/routes/paths';

const ICONS = {
  carnet: <ContactEmergencyRoundedIcon />,
  contributor: <PersonAddRoundedIcon />,
  contribution: <PriceCheckRoundedIcon />,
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
      // {
      //   title: 'Panel Principal',
      //   path: paths.dashboard.root,
      //   icon: ICONS.principal,
      //   info: <Label>v{CONFIG.appVersion}</Label>,
      // },
      { title: 'Inicio', path: paths.dashboard.principal, icon: ICONS.principal },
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
        children: [
          // { title: 'Listar', path: paths.dashboard.users.root },
          // { title: 'Detalles', path: paths.dashboard.users.demo.details },
          { title: 'Actualizar información', path: paths.dashboard.opInformation.new },
          // { title: 'Editar', path: paths.dashboard.product.demo.edit },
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
        title: 'Usuarios',
        path: paths.dashboard.users.root,
        icon: ICONS.users,
        children: [
          { title: 'Listar', path: paths.dashboard.users.root },
          // { title: 'Detalles', path: paths.dashboard.users.demo.details },
          { title: 'Crear', path: paths.dashboard.users.new },
          // { title: 'Editar', path: paths.dashboard.product.demo.edit },
        ],
      },
      {
        title: 'Carnetización',
        path: paths.dashboard.carnetization.root,
        icon: ICONS.carnet,
        children: [
          { title: 'Listar', path: paths.dashboard.carnetization.root },
          // { title: 'Detalles', path: paths.dashboard.carnetization.demo.details },
          { title: 'Crear', path: paths.dashboard.carnetization.new },
          // { title: 'Editar', path: paths.dashboard.product.demo.edit },
        ],
      },
      {
        title: 'Aportantes',
        path: paths.dashboard.contributor.root,
        icon: ICONS.contributor,
        children: [
          { title: 'Listar', path: paths.dashboard.contributor.root },
          // { title: 'Detalles', path: paths.dashboard.contributor.demo.details },
          { title: 'Create', path: paths.dashboard.contributor.new },
          // { title: 'Edit', path: paths.dashboard.contributor.demo.edit },
        ],
      },
      {
        title: 'Aportes',
        path: paths.dashboard.contribution.root,
        icon: ICONS.contribution,
        children: [
          { title: 'Listar', path: paths.dashboard.contribution.root },
          // { title: 'Detalles', path: paths.dashboard.contribution.demo.details },
          { title: 'Crear', path: paths.dashboard.contribution.new },
          // { title: 'Editar', path: paths.dashboard.contributor.demo.edit },
        ],
      },
    ],
  },
];
