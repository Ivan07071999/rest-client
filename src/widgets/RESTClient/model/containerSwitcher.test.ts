import containerReducer, {
  ContainerType,
  currentContainerSlice,
} from './containerSwitcher';

const { switchContainer } = currentContainerSlice.actions;

describe('containerSwitcher', () => {
  it('starts with the headers tab selected', () => {
    const state = containerReducer(undefined, { type: 'init' });

    expect(state.currentContainer).toBe(ContainerType.Headers);
  });

  it('switches between request panels', () => {
    let state = containerReducer(undefined, { type: 'init' });

    state = containerReducer(state, switchContainer(ContainerType.Body));
    expect(state.currentContainer).toBe(ContainerType.Body);

    state = containerReducer(state, switchContainer(ContainerType.Snippet));
    expect(state.currentContainer).toBe(ContainerType.Snippet);
  });
});