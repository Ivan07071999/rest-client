import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface IRequestState {
  methods: string[];
  currentMethod: string;
  inputValue: string;
  body: string
}

const initialState: IRequestState = {
  methods: ['GET', 'POST', 'DELETE', 'PUT', 'PATCH'],
  currentMethod: 'GET',
  inputValue: 'https://jsonplaceholder.typicode.com/posts/1',
  body: '{ "title": "foo", "body": "bar", "userId": 1 }',
};

export const requestSlice = createSlice({
  name: 'request',
  initialState,
  reducers: {
    selectMethod(state, action: PayloadAction<string>) {
      state.currentMethod = action.payload;
    },
    changeInputValue(state, action: PayloadAction<string>) {
      state.inputValue = action.payload;
    },
    setBody: (state, action: PayloadAction<string>) => {
      state.body = action.payload;
    },
  },
});

export default requestSlice.reducer;
