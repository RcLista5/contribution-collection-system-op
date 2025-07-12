import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import type { AuthState } from 'src/types/auth';

import { createSlice } from '@reduxjs/toolkit';

const initialState: AuthState = {
  // contributorList: [],
  user: null,
  // loading: false,
  // error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession: (state, action: PayloadAction<any | null>) => {
      state.user = action.payload;
    },
    resetSession: (state) => {
      state.user = null;
    },

    // setLoading: (state, action: PayloadAction<boolean>) => {
    //   state.loading = action.payload;
    // },
    // setError: (state, action: PayloadAction<string | null>) => {
    //   state.error = action.payload;
    // },

    resetAllData: () => initialState,
  },
});

export const { setSession, resetSession, resetAllData } = authSlice.actions;

export const selectAuth = (state: RootState) => state.auth;
export const { reducer } = authSlice;

// import type { PayloadAction } from '@reduxjs/toolkit';
// import type { AuthState } from 'src/types/auth';

// import { createSlice } from '@reduxjs/toolkit';

// const initialState: AuthState = {
//   // isAuthenticated: false,
//   // token: null,
//   user: null,
// };

// const authSlice = createSlice({
//   name: 'auth',
//   initialState,
//   reducers: {
//     setUserSession: (state, action: PayloadAction<any>) => {
//       state.user = action.payload.user;
//     },
//     setSession: (state, action: PayloadAction<any>) => {
//       // state.token = action.payload.token;
//       state.user = action.payload.user;
//       // state.isAuthenticated = true;
//     },
//     resetSession: (state) => {
//       // state.token = null;
//       state.user = null;
//       // state.isAuthenticated = false;
//     },
//     setLogoutSession: (state) => {
//       // state.token = null;
//       state.user = null;
//       // state.isAuthenticated = false;
//     },
//   },
// });
// export const { setUserSession, setSession, resetSession, setLogoutSession } = authSlice.actions;
// //export const selectAuth = (state: RootState) => state.auth;
// export const { reducer } = authSlice;
