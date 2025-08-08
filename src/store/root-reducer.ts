import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
// store/root-reducer.ts
import { combineReducers } from '@reduxjs/toolkit';

import userReducer from '../slices/users';
import collectionReducer from '../slices/collection';
import reportsPDFReducer from '../slices/reports-pdf';
import { reducer as authReducer } from '../slices/auth';
import { reducer as contributorReducer } from '../slices/contributor';
// Puedes elegir qué slices quieres persistir
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'collection', 'contributor', 'user', 'reportsPDF'],
};

const appReducer = combineReducers({
  auth: authReducer,
  user: userReducer,
  collection: collectionReducer,
  contributor: contributorReducer,
  reportsPDF: reportsPDFReducer,
});

export const rootReducer = persistReducer(persistConfig, appReducer);
