import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
// store/root-reducer.ts
import { combineReducers } from '@reduxjs/toolkit';

import { reducer as authReducer } from '../slices/auth';
import { reducer as contributorReducer } from '../slices/contributor';

// Puedes elegir qué slices quieres persistir
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'users', 'process', 'contributor', 'landOccupation'],
};

const appReducer = combineReducers({
  auth: authReducer,
  // users: usersReducer,
  // landOccupation: landOccupationReducer,
  // process: processReducer,
  contributor: contributorReducer,
});

export const rootReducer = persistReducer(persistConfig, appReducer);
