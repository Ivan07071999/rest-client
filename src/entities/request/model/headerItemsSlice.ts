import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IItem } from './headerItems';

export type Headers = {
  key: string;
  value: string;
};
export interface ItemsState {
  items: IItem[];
  error: string;
  headers: Headers[];
  userId: number | null;

}

const initialState: ItemsState = {
  items: [
    {
      id: 0,
      selected: false,
      firstInput: 'Custom Header',
      secondInput: 'sample-value',
    },
    {
      id: 1,
      selected: false,
      firstInput: '',
      secondInput: '',
    },
    {
      id: 2,
      selected: false,
      firstInput: '',
      secondInput: '',
    },
  ],
  headers: [{ key: '', value: '' }],
  error: '',
  userId: null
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
      state.items[action.payload.index].firstInput = action.payload.value;
    },
    changeSecondInputValue(
      state,
      action: PayloadAction<{ value: string; index: number }>
    ) {
      state.items[action.payload.index].secondInput = action.payload.value;
    },
    setHeaders(state, action: PayloadAction<Headers[]>) {
      state.headers = action.payload;
    },
    setUserId(state, action: PayloadAction<number>) {
      state.userId = action.payload;
    }
  },
});

export default headerItemsSlice.reducer;
