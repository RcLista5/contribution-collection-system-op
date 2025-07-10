import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import type { IContributorStore, IContributorDetails } from 'src/types/contributor';

import { createSlice } from '@reduxjs/toolkit';

const initialState: IContributorStore = {
  contributorList: [],
  contributorData: null,
  loading: false,
  error: null,
};

const contributorsSlice = createSlice({
  name: 'contributors',
  initialState,
  reducers: {
    setContributorData: (state, action: PayloadAction<IContributorDetails | null>) => {
      state.contributorData = action.payload;
    },
    resetContributorData: (state) => {
      state.contributorData = null;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    resetAllData: () => initialState,
  },
});

export const { setContributorData, resetContributorData, setLoading, resetAllData } =
  contributorsSlice.actions;

export const selectContributor = (state: RootState) => state.contributor;
export const { reducer } = contributorsSlice;
