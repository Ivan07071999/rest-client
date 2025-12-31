import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { getAPI } from '../services/getData';
import { deleteAPI } from '../services/deleteData';
import { postApi } from '../services/postAPI';
import { putApi } from '../services/putData';
import { patchApi } from '../services/patchData';
import itemsSlice from './reducers/headerItemsSlice';
import containerSlice from './reducers/containerSwitcher';
import requestSlice from './reducers/requestSlice';
import variablesSlice from './reducers/variables';

const rootReducer = combineReducers({
  itemsSlice,
  containerSlice,
  requestSlice,
  variablesSlice,
  [getAPI.reducerPath]: getAPI.reducer,
  [deleteAPI.reducerPath]: deleteAPI.reducer,
  [postApi.reducerPath]: postApi.reducer,
  [putApi.reducerPath]: putApi.reducer,
  [patchApi.reducerPath]: patchApi.reducer
});

export const setupStore = () => {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware()
        .concat(getAPI.middleware)
        .concat(deleteAPI.middleware)
        .concat(postApi.middleware)
        .concat(putApi.middleware)
        .concat(patchApi.middleware)
  });
};

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore['dispatch'];
