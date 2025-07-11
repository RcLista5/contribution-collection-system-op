// src/redux/slices/collection.slice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ICollectionDetails } from 'src/types/collection';

interface CollectionState {
  list: ICollectionDetails[];
  selected: ICollectionDetails | null;
}

const initialState: CollectionState = {
  list: [],
  selected: null,
};

export const collectionSlice = createSlice({
  name: 'collection',
  initialState,
  reducers: {
    setCollections: (state, action: PayloadAction<ICollectionDetails[]>) => {
      state.list = action.payload;
    },
    setSelectedCollection: (state, action: PayloadAction<ICollectionDetails | null>) => {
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
      state.selected = null;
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
