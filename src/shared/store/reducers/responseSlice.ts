import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ResponseData {
  data: any;
  status: number | null;
}

interface ResponseState {
  response: ResponseData | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: ResponseState = {
  response: null,
  isLoading: false,
  error: null,
};

export const responseSlice = createSlice({
  name: 'response',
  initialState,
  reducers: {
    setLoading: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    setSuccess: (
      state,
      action: PayloadAction<{ data: any; status: number }>
    ) => {
      state.response = {
        data: action.payload.data,
        status: action.payload.status,
      };
      state.isLoading = false;
      state.error = null;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isLoading = false;
      state.response = null;
    },
  },
});

export default responseSlice.reducer;
