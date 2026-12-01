import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type variableType = {
  id: number;
  selected: boolean;
  variable: string;
  value: string;
};

export type variablesStateType = {
  variables: variableType[];
  variablesObj: Record<string, string>;
};

const initialState: variablesStateType = {
  variables: [
    {
      id: 1,
      selected: true,
      variable: 'BASE_URL',
      value: 'https://jsonplaceholder.typicode.com/posts',
    },
    {
      id: 2,
      selected: false,
      variable: '',
      value: '',
    },
    {
      id: 3,
      selected: false,
      variable: '',
      value: '',
    },
  ],
  variablesObj: {
    '': ''
  }
};

export const variablesSlice = createSlice({
  name: 'variables',
  initialState,
  reducers: {
    deleteVariable(state, action: PayloadAction<number>) {
      state.variables = state.variables.filter(
        (variable) => variable.id !== action.payload
      );
    },
    addVariable(state, action: PayloadAction<variableType>) {
      state.variables.push(action.payload);
    },
    selectVariable(state, action: PayloadAction<number>) {
      state.variables[action.payload].selected = state.variables[action.payload]
        .selected
        ? false
        : true;
    },
    changeFirstInputValue(
      state,
      action: PayloadAction<{ value: string; index: number }>
    ) {
      state.variables[action.payload.index].variable = action.payload.value;
    },
    changeSecondInputValue(
      state,
      action: PayloadAction<{ value: string; index: number }>
    ) {
      state.variables[action.payload.index].value = action.payload.value;
    },
    setVariablesObj(state, action: PayloadAction<Record<string, string>>) {
      state.variablesObj = action.payload;
    },
  },
});

export default variablesSlice.reducer;
