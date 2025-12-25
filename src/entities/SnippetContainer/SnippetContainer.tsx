'use client';

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useEffect } from 'react';
import { getSnippet } from '@/features/requests/snippets';
import { useAppDispatch, useAppSelector } from '@/features/hooks/redux';
import { requestSlice } from '@/shared/store/reducers/requestSlice';
import styles from './SnipetContainer.module.css';

export const myCustomTheme = {
  ...vscDarkPlus,
  pre: {
    backgroundColor: '#ced8e6ff',
    color: '#c9d1d9',
    borderRadius: '8px',
    fontSize: '14px',
    overflow: 'auto',
    height: '100%',
  },
  linenumber: {
    color: '#8b949e',
    backgroundColor: 'transparent',
    paddingRight: '1.5rem',
  },
  code: {
    color: '#c9d1d9',
    backgroundColor: 'transparent',
  },
};

const SnippetContainer = () => {
  const { inputValue, currentMethod, currentSnippet, body, snippet } =
    useAppSelector((state) => state.requestSlice);
  const { headers } = useAppSelector((state) => state.itemsSlice);
  const { setSnippetInState } = requestSlice.actions;
  const dispatch = useAppDispatch();

  useEffect(() => {
    const loadSnippet = async () => {
      try {
        const result = await getSnippet(
          inputValue,
          currentMethod,
          currentSnippet.language,
          currentSnippet.method,
          body,
          headers
        );
        dispatch(setSnippetInState(result));
      } catch (error) {
        if (error instanceof Error) {
          setSnippetInState('Failed to load snippet');
        }
      }
    };
    loadSnippet();
  }, [
    body,
    currentMethod,
    currentSnippet.language,
    currentSnippet.method,
    dispatch,
    headers,
    inputValue,
    setSnippetInState,
    snippet,
  ]);

  return (
    <div className={styles.container}>
      <SyntaxHighlighter
        language="javascript"
        style={myCustomTheme}
        showLineNumbers={true}
        wrapLines={true}
        PreTag="div"
        className={styles.codeBlock}
      >
        {snippet}
      </SyntaxHighlighter>
    </div>
  );
};

export default SnippetContainer;
