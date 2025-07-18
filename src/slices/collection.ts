// src/redux/slices/collection.slice.ts
import type { PayloadAction } from '@reduxjs/toolkit';
import type { ICollectionDetails } from 'src/types/collection';

import { createSlice } from '@reduxjs/toolkit';

interface CollectionState {
  list: ICollectionDetails[];
  selected: ICollectionDetails;
}

const initialState: CollectionState = {
  list: [],
  selected: {} as ICollectionDetails,
};

export const collectionSlice = createSlice({
  name: 'collection',
  initialState,
  reducers: {
    setCollections: (state, action: PayloadAction<ICollectionDetails[]>) => {
      state.list = action.payload;
    },
    setSelectedCollection: (state, action: PayloadAction<ICollectionDetails>) => {
      state.selected = action.payload;
    },
    addCollection: (state, action: PayloadAction<ICollectionDetails>) => {
      state.list.push(action.payload);
    },
    updateCollection: (state, action: PayloadAction<ICollectionDetails>) => {
      const index = state.list.findIndex(
        (item) => item.collection_id === action.payload.collection_id
      );
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
    clearCollections: (state) => {
      state.list = [];
      state.selected = {} as ICollectionDetails;
    },
  },
});

export const {
  setCollections,
  setSelectedCollection,
  addCollection,
  updateCollection,
  clearCollections,
} = collectionSlice.actions;

export default collectionSlice.reducer;
