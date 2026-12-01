import requestReducer, { requestSlice } from './requestSlice';

const {
  selectMethod,
  changeInputValue,
  setBody,
  setErrorJSON,
  setApiState,
} = requestSlice.actions;

describe('requestSlice', () => {
  it('updates request method and url', () => {
    let state = requestReducer(undefined, { type: 'init' });

    state = requestReducer(state, selectMethod('POST'));
    state = requestReducer(state, changeInputValue('https://example.com'));

    expect(state.currentMethod).toBe('POST');
    expect(state.inputValue).toBe('https://example.com');
  });

  it('stores body content and api flags', () => {
    let state = requestReducer(undefined, { type: 'init' });

    state = requestReducer(state, setBody('{"id":1}'));
    state = requestReducer(
      state,
      setApiState({
        apiIsLoading: true,
        apiIsError: false,
        responseStatus: 200,
      })
    );

    expect(state.body).toBe('{"id":1}');
    expect(state.apiIsLoading).toBe(true);
    expect(state.responseStatus).toBe(200);
  });

  it('marks json body as invalid when parser type is JSON', () => {
    let state = requestReducer(undefined, { type: 'init' });

    state = requestReducer(state, setErrorJSON('JSON'));

    expect(state.isJSON).toBe(false);
  });
});