import type { TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from './index';

import { useDispatch as useReduxDispatch, useSelector as useReduxSelector } from 'react-redux';

export const useSelector: TypedUseSelectorHook<RootState> = useReduxSelector;
export const useDispatch = () => useReduxDispatch<AppDispatch>();
