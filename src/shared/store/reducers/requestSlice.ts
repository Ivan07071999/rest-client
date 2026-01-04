import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ISnippet {
  methodName: string;
  language: string;
  method: string;
}
export interface ApiError {
  status: number | string;
  data?: unknown;
  message?: string;
}
export interface IRequestState {
  methods: string[];
  currentMethod: string;
  inputValue: string;
  apiData: unknown;
  apiIsLoading: boolean;
  apiIsError: boolean;
  apiError: ApiError | null;
  body: string;
  bodyType: string;
  isJSON: boolean;
  snippets: ISnippet[];
  currentSnippet: ISnippet;
  responseStatus: number | string;
  snippet: string;
}

const initialState: IRequestState = {
  methods: ['GET', 'POST', 'DELETE', 'PUT', 'PATCH'],
  currentMethod: 'GET',
  inputValue: 'https://jsonplaceholder.typicode.com/posts/1',
  apiData: null,
  apiIsLoading: false,
  apiIsError: false,
  apiError: null,
  body: '',
  bodyType: 'JSON',
  isJSON: true,
  snippets: [
    {
      methodName: 'CURL',
      language: 'curl',
      method: 'cURL',
    },
    {
      methodName: 'JAVASCRIPT-FETCH',
      language: 'javascript',
      method: 'fetch',
    },
    { methodName: 'JAVASCRIPT-XHR', language: 'javascript', method: 'xhr' },
    {
      methodName: 'NODE-JS',
      language: 'nodejs',
      method: 'native',
    },
    { methodName: 'PYTHON', language: 'python', method: 'requests' },
    { methodName: 'JAVA', language: 'java', method: 'okhttp' },
    { methodName: 'C#', language: 'csharp', method: 'httpclient' },
    { methodName: 'GO', language: 'go', method: 'native' },
  ],
  currentSnippet: {
    methodName: 'CURL',
    language: 'curl',
    method: 'cURL',
  },
  responseStatus: 200,
  snippet: '',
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
    setSnippet(state, action: PayloadAction<ISnippet>) {
      state.currentSnippet = action.payload;
    },
    setApiState: (
      state,
      action: PayloadAction<
        Partial<Omit<IRequestState, 'methods' | 'currentMethod' | 'inputValue'>>
      >
    ) => {
      Object.assign(state, action.payload);
    },
    setBodyType(state, action: PayloadAction<string>) {
      state.bodyType = action.payload;
    },
    setErrorJSON(state, action: PayloadAction<string>) {
      if (action.payload !== 'JSON' && state.bodyType !== 'TEXT') {
        state.isJSON = true;
      } else {
        state.isJSON = false;
      }
    },
    setResponseStatus(state, action: PayloadAction<number | string>) {
      state.responseStatus = action.payload;
    },
    setSnippetInState(state, action: PayloadAction<string>) {
      state.snippet = action.payload;
    },
  },
});

export default requestSlice.reducer;
