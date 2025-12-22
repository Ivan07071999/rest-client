import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { getAPI } from '../services/getData';
import { deleteAPI } from '../services/deleteData';
import itemsSlice from './reducers/headerItemsSlice';
import containerSlice from './reducers/containerSwitcher';
import requestSlice from './reducers/requestSlice';
// import responseSlice from './reducers/responseSlice';

const rootReducer = combineReducers({
  itemsSlice,
  containerSlice,
  requestSlice,
  // responseSlice,
  [getAPI.reducerPath]: getAPI.reducer,
  [deleteAPI.reducerPath]: deleteAPI.reducer,
});

export const setupStore = () => {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware()
        .concat(getAPI.middleware)
        .concat(deleteAPI.middleware),
  });
};

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore['dispatch'];
