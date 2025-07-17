// ----------------------------------------------------------------------

// import { kebabCase } from "es-toolkit";

// import { _id, _postTitles } from "src/_mock";

// const MOCK_ID = _id[1];
//const MOCK_TITLE = 'a';//_postTitles[2];
const MOCK_ID = 'e99f09a7-dd88-49d5-b1c8-1daf80c2d7b1';

const ROOTS = {
  AUTH: '/auth',
  DASHBOARD: '/dashboard',
  DASHBOARD_ADMIN: '/dashboard/admin',
  DASHBOARD_SUPERADMIN: '/dashboard/super-admin',
};

// ----------------------------------------------------------------------

export const paths = {
  faqs: '/faqs',
  splenderCode: 'https://www.splendercode.com/',
  product: {
    root: `/product`,
    checkout: `/product/checkout`,
    details: (id: string) => `/product/${id}`,
    demo: { details: `/product/${MOCK_ID}` },
  },
  contributor: {
    root: `/contributor`,
    checkout: `/contributor/checkout`,
    details: (id: string) => `/contributor/${id}`,
    demo: { details: `/contributor/${MOCK_ID}` },
  },

  // AUTH
  auth: {
    amplify: {
      signIn: `${ROOTS.AUTH}/amplify/sign-in`,
      verify: `${ROOTS.AUTH}/amplify/verify`,
      signUp: `${ROOTS.AUTH}/amplify/sign-up`,
      updatePassword: `${ROOTS.AUTH}/amplify/update-password`,
      resetPassword: `${ROOTS.AUTH}/amplify/reset-password`,
    },
    jwt: {
      signIn: `${ROOTS.AUTH}/jwt/sign-in`,
      signUp: `${ROOTS.AUTH}/jwt/sign-up`,
    },
    firebase: {
      signIn: `${ROOTS.AUTH}/firebase/sign-in`,
      verify: `${ROOTS.AUTH}/firebase/verify`,
      signUp: `${ROOTS.AUTH}/firebase/sign-up`,
      resetPassword: `${ROOTS.AUTH}/firebase/reset-password`,
    },
    auth0: {
      signIn: `${ROOTS.AUTH}/auth0/sign-in`,
    },
    supabase: {
      signIn: `${ROOTS.AUTH}/supabase/sign-in`,
      verify: `${ROOTS.AUTH}/supabase/verify`,
      signUp: `${ROOTS.AUTH}/supabase/sign-up`,
      updatePassword: `${ROOTS.AUTH}/supabase/update-password`,
      resetPassword: `${ROOTS.AUTH}/supabase/reset-password`,
    },
  },
  // DASHBOARD
  dashboard: {
    root: ROOTS.DASHBOARD,
    account: `${ROOTS.DASHBOARD}/account`,
    principal: `${ROOTS.DASHBOARD}/principal`,
    users: {
      root: `${ROOTS.DASHBOARD_SUPERADMIN}/users`,
      new: `${ROOTS.DASHBOARD_SUPERADMIN}/users/new`,
      edit: (id: string) => `${ROOTS.DASHBOARD_SUPERADMIN}/users/${id}/edit`,
      details: (id: string) => `${ROOTS.DASHBOARD_SUPERADMIN}/users/${id}/details`,
    },
    opInformation: {
      new: `${ROOTS.DASHBOARD_SUPERADMIN}/op-information/new`,
      // edit: (id: string) => `${ROOTS.DASHBOARD_SUPERADMIN}/op-information/${id}/edit`,
    },
    contribution: {
      root: `${ROOTS.DASHBOARD_ADMIN}/contribution`,
      new: `${ROOTS.DASHBOARD_ADMIN}/contribution/new`,
      details: (id: string) => `${ROOTS.DASHBOARD_ADMIN}/contribution/${id}/details`,
      edit: (id: string) => `${ROOTS.DASHBOARD_ADMIN}/contribution/${id}/edit`,
    },
    carnetization: {
      root: `${ROOTS.DASHBOARD_ADMIN}/carnetization`,
      new: `${ROOTS.DASHBOARD_ADMIN}/carnetization/new`,
      edit: (id: string) => `${ROOTS.DASHBOARD_ADMIN}/carnetization/${id}/edit`,
    },
    contributor: {
      root: `${ROOTS.DASHBOARD_ADMIN}/contributor`,
      new: `${ROOTS.DASHBOARD_ADMIN}/contributor/new`,
      details: (id: string) => `${ROOTS.DASHBOARD_ADMIN}/contributor/${id}`,
      edit: (id: string) => `${ROOTS.DASHBOARD_ADMIN}/contributor/${id}/edit`,
      card: (id: string) => `${ROOTS.DASHBOARD_ADMIN}/contributor/${id}/card`,
      demo: {
        details: `${ROOTS.DASHBOARD_ADMIN}/contributor/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD_ADMIN}/contributor/${MOCK_ID}/edit`,
      },
    },
  },
};
