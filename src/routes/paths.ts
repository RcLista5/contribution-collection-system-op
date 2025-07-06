// ----------------------------------------------------------------------

// import { kebabCase } from "es-toolkit";

// import { _id, _postTitles } from "src/_mock";

// const MOCK_ID = _id[1];
//const MOCK_TITLE = 'a';//_postTitles[2];
const MOCK_ID = 'e99f09a7-dd88-49d5-b1c8-1daf80c2d7b1';

const ROOTS = {
  AUTH: '/auth',
  DASHBOARD: '/dashboard',
};

// ----------------------------------------------------------------------

export const paths = {
  faqs: '/faqs',
  minimalStore: 'https://mui.com/store/items/minimal-dashboard/',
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
    two: `${ROOTS.DASHBOARD}/two`,
    three: `${ROOTS.DASHBOARD}/three`,
    group: {
      root: `${ROOTS.DASHBOARD}/group`,
      five: `${ROOTS.DASHBOARD}/group/five`,
      six: `${ROOTS.DASHBOARD}/group/six`,
    },
    product: {
      root: `${ROOTS.DASHBOARD}/product`,
      new: `${ROOTS.DASHBOARD}/product/new`,
      details: (id: string) => `${ROOTS.DASHBOARD}/product/${id}`,
      edit: (id: string) => `${ROOTS.DASHBOARD}/product/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/product/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/product/${MOCK_ID}/edit`,
      },
    },
    contributor: {
      root: `${ROOTS.DASHBOARD}/contributor`,
      new: `${ROOTS.DASHBOARD}/contributor/new`,
      details: (id: string) => `${ROOTS.DASHBOARD}/contributor/${id}`,
      edit: (id: string) => `${ROOTS.DASHBOARD}/contributor/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/contributor/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/contributor/${MOCK_ID}/edit`,
      },
    },
    collection: {
      root: `${ROOTS.DASHBOARD}/contributor`,
      new: `${ROOTS.DASHBOARD}/collection/new`,
      details: (id: string) => `${ROOTS.DASHBOARD}/contributor/${id}`,
      edit: (id: string) => `${ROOTS.DASHBOARD}/contributor/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/contributor/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/contributor/${MOCK_ID}/edit`,
      },
    },
  },
};
