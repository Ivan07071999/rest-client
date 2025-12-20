import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IItem } from './types/headerItems';

interface ItemsState {
  items: IItem[];
  error: string;
}

const initialState: ItemsState = {
  items: [
    {
      id: 0,
      selected: true,
      firstInput: {
        value: 'Custom Header',
        placeholder: 'header',
      },
      secondInput: {
        value: 'sample-value',
        placeholder: 'value',
      },
    },
    {
      id: 1,
      selected: false,
      firstInput: {
        value: '',
        placeholder: 'header',
      },
      secondInput: {
        value: '',
        placeholder: 'value',
      },
    },
    {
      id: 2,
      selected: false,
      firstInput: {
        value: '',
        placeholder: 'header',
      },
      secondInput: {
        value: '',
        placeholder: 'value',
      },
    },
  ],
  error: '',
};

export const headerItemsSlice = createSlice({
  name: 'item',
  initialState,
  reducers: {
    deleteItem(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    addItem(state, action: PayloadAction<IItem>) {
      state.items.push(action.payload);
    },
    selectItem(state, action: PayloadAction<number>) {
      state.items[action.payload].selected = state.items[action.payload]
        .selected
        ? false
        : true;
    },
    changeFirstInputValue(
      state,
      action: PayloadAction<{ value: string; index: number }>
    ) {
      state.items[action.payload.index].firstInput.value = action.payload.value;
    },
    changeSecondInputValue(
      state,
      action: PayloadAction<{ value: string; index: number }>
    ) {
      state.items[action.payload.index].secondInput.value =
        action.payload.value;
    },
  },
});

export default headerItemsSlice.reducer;
