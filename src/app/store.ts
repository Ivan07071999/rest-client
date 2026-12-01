'use client';

import { combineReducers } from '@reduxjs/toolkit';
import {
  deleteAPI,
  getAPI,
  patchApi,
  postApi,
  putApi,
} from '@/features/send-request';
import {
  headerItemsReducer,
  type ItemsState,
  type IRequestState,
  requestReducer,
} from '@/entities/request';
import {
  variablesReducer,
  type variablesStateType,
} from '@/entities/variable';
import containerReducer, {
  type ICurrentContainer,
} from '@/widgets/RESTClient/model/containerSwitcher';
import { setupStore } from '@/shared/store/store';

declare module '@/shared/store/store' {
  interface AppState {
    itemsSlice: ItemsState;
    containerSlice: ICurrentContainer;
    requestSlice: IRequestState;
    variablesSlice: variablesStateType;
    getAPI: ReturnType<typeof getAPI.reducer>;
    deleteAPI: ReturnType<typeof deleteAPI.reducer>;
    postApi: ReturnType<typeof postApi.reducer>;
    putApi: ReturnType<typeof putApi.reducer>;
    patchApi: ReturnType<typeof patchApi.reducer>;
  }
}

export function makeStore() {
  return setupStore(
    combineReducers({
      itemsSlice: headerItemsReducer,
      containerSlice: containerReducer,
      requestSlice: requestReducer,
      variablesSlice: variablesReducer,
      [getAPI.reducerPath]: getAPI.reducer,
      [deleteAPI.reducerPath]: deleteAPI.reducer,
      [postApi.reducerPath]: postApi.reducer,
      [putApi.reducerPath]: putApi.reducer,
      [patchApi.reducerPath]: patchApi.reducer,
    }),
    [
      getAPI.middleware,
      deleteAPI.middleware,
      postApi.middleware,
      putApi.middleware,
      patchApi.middleware,
    ],
  );
}
