// src/redux/slices/collection.slice.ts
import type { PayloadAction } from '@reduxjs/toolkit';
import type { IAdminDetails } from 'src/types/users';

import { createSlice } from '@reduxjs/toolkit';

interface UserState {
  list: IAdminDetails[];
  selected: IAdminDetails;
}

const initialState: UserState = {
  list: [],
  selected: {} as IAdminDetails,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<IAdminDetails[]>) => {
      state.list = action.payload;
    },
    setSelectedUser: (state, action: PayloadAction<IAdminDetails>) => {
      state.selected = action.payload;
    },
    clearUsers: (state) => {
      state.list = [];
      state.selected = {} as IAdminDetails;
    },
  },
});

export const { setUsers, setSelectedUser, clearUsers } = userSlice.actions;

export default userSlice.reducer;
