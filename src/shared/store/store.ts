import {
  configureStore,
  type Middleware,
  type Reducer,
  type ThunkDispatch,
  type UnknownAction,
} from '@reduxjs/toolkit';

// Поля добавляет src/app/store.ts через declaration merging.
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AppState {}

export const setupStore = (
  reducer: Reducer,
  extraMiddleware: Middleware[] = [],
) => {
  return configureStore({
    reducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(extraMiddleware),
  });
};

export type RootState = AppState;
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = ThunkDispatch<RootState, undefined, UnknownAction>;
