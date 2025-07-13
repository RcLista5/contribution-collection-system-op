import type { PayloadAction } from '@reduxjs/toolkit';
import type { IContributorStore, IContributorDetails } from 'src/types/contributor';

import { createSlice } from '@reduxjs/toolkit';

const initialState: IContributorStore = {
  contributorList: [],
  contributorData: {} as IContributorDetails,
  loading: false,
  error: null,
};

const contributorsSlice = createSlice({
  name: 'contributors',
  initialState,
  reducers: {
    setContributorData: (state, action: PayloadAction<IContributorDetails>) => {
      state.contributorData = action.payload;
    },
    resetContributorData: (state) => {
      state.contributorData = {} as IContributorDetails;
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

// export const selectContributor = (state: RootState) => state.contributor;
export const { reducer } = contributorsSlice;
