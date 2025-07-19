import type { PayloadAction } from '@reduxjs/toolkit';
import type { AuthState } from 'src/types/auth';
import type { IAdminDetails } from 'src/types/users';

import { createSlice } from '@reduxjs/toolkit';

const initialState: AuthState = {
  user: null,
  userData: null,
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

    setData: (state, action: PayloadAction<IAdminDetails | null>) => {
      state.userData = action.payload;
    },
    resetData: (state) => {
      state.userData = null;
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

export const { setSession, resetSession, setData, resetData, resetAllData } = authSlice.actions;

// export const selectAuth = (state: RootState) => state.auth;
export const { reducer } = authSlice;
