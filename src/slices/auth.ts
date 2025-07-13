import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from 'src/store';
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

// export const selectAuth = (state: RootState) => state.auth;
export const { reducer } = authSlice;
