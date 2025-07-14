import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
// store/root-reducer.ts
import { combineReducers } from '@reduxjs/toolkit';

import collectionReducer from '../slices/collection';
import { reducer as authReducer } from '../slices/auth';
import { reducer as contributorReducer } from '../slices/contributor';
// Puedes elegir qué slices quieres persistir
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'collection', 'contributor'],
};

const appReducer = combineReducers({
  auth: authReducer,
  // users: usersReducer,
  // landOccupation: landOccupationReducer,
  // process: processReducer,
  collection: collectionReducer,
  contributor: contributorReducer,
});

export const rootReducer = persistReducer(persistConfig, appReducer);
