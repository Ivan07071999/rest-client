import headerItemsReducer, {
  headerItemsSlice,
} from './headerItemsSlice';

const { addItem, deleteItem, selectItem, setHeaders, setUserId } =
  headerItemsSlice.actions;

describe('headerItemsSlice', () => {
  it('adds and removes header rows', () => {
    let state = headerItemsReducer(undefined, { type: 'init' });

    state = headerItemsReducer(
      state,
      addItem({
        id: 99,
        selected: false,
        firstInput: 'X-Test',
        secondInput: '1',
      })
    );
    expect(state.items).toHaveLength(4);

    state = headerItemsReducer(state, deleteItem(99));
    expect(state.items.some((item) => item.id === 99)).toBe(false);
  });

  it('toggles selection and updates headers', () => {
    let state = headerItemsReducer(undefined, { type: 'init' });
    const initial = state.items[0].selected;

    state = headerItemsReducer(state, selectItem(0));
    expect(state.items[0].selected).toBe(!initial);

    state = headerItemsReducer(
      state,
      setHeaders([{ key: 'Accept', value: 'application/json' }])
    );
    expect(state.headers).toEqual([
      { key: 'Accept', value: 'application/json' },
    ]);

    state = headerItemsReducer(state, setUserId(12));
    expect(state.userId).toBe(12);
  });
});