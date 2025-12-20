import { combineReducers, configureStore } from "@reduxjs/toolkit";
import itemsSlice from './reducers/headerItemsSlice';
import containerSlice from './reducers/containerSwitcher';

const rootReducer = combineReducers({
  itemsSlice,
  containerSlice
});

export const setupStore = () => {
  return configureStore({
    reducer: rootReducer
  });
};

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore['dispatch'];
