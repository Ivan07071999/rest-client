import { JSX } from 'react';
import { useAppSelector } from '@/shared/store';
import { ContainerType } from '../model/containerSwitcher';
import RequestHead from './RequestHead/RequestHead';
import RequestContainer from './RequestContainer/RequestContainer';
import BodyContainer from './BodyContainer/BodyContainer';
import SnippetContainer from './SnippetContainer/SnippetContainer';
import BodyRequest from './BodyContainer/BodyRequest/BodyRequest';
import SnippetHead from './SnippetContainer/SnippetHead/SnippetHead';

const Switcher = () => {
  const { currentContainer } = useAppSelector((state) => state.containerSlice);
  const containerComponents: Record<ContainerType, () => JSX.Element> = {
    [ContainerType.Headers]: () => (
      <>
        <RequestHead />
        <RequestContainer />
      </>
    ),
    [ContainerType.Body]: () => (
      <>
        <BodyRequest />
        <BodyContainer />
      </>
    ),
    [ContainerType.Snippet]: () => (
      <>
        <SnippetHead />
        <SnippetContainer />
      </>
    ),
  };

  const ComponentToRender = containerComponents[currentContainer];

  return ComponentToRender ? <ComponentToRender /> : null;
};

export default Switcher;
