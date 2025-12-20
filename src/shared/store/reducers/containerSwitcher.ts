import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ContainerType } from "@/entities/Switcher";

interface ICurrentContainer {
  currentContainer: ContainerType;
};

const initialState: ICurrentContainer = {
  currentContainer: ContainerType.Headers,
};

export const currentContainerSlice = createSlice({
  name: 'container',
  initialState,
  reducers: {
    switchContainer(state, action: PayloadAction<ContainerType>) {
      state.currentContainer = action.payload;
    }
  }
});

export default currentContainerSlice.reducer;
