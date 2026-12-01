import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export enum ContainerType {
  Headers = 0,
  Body = 1,
  Snippet = 2,
}

export interface ICurrentContainer {
  currentContainer: ContainerType;
}

const initialState: ICurrentContainer = {
  currentContainer: ContainerType.Headers,
};

export const currentContainerSlice = createSlice({
  name: 'container',
  initialState,
  reducers: {
    switchContainer(state, action: PayloadAction<ContainerType>) {
      state.currentContainer = action.payload;
    },
  },
});

export default currentContainerSlice.reducer;
