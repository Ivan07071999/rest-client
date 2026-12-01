'use client';

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useEffect } from 'react';
import { getSnippet } from '@/features/send-request';
import { useAppDispatch, useAppSelector } from '@/shared/store';
import { requestSlice } from '@/entities/request';
import styles from './SnipetContainer.module.css';

const monoFont = 'var(--font-mono), ui-monospace, monospace';

export const myCustomTheme = {
  ...vscDarkPlus,
  'pre[class*="language-"]': {
    ...vscDarkPlus['pre[class*="language-"]'],
    fontFamily: monoFont,
  },
  'code[class*="language-"]': {
    ...vscDarkPlus['code[class*="language-"]'],
    fontFamily: monoFont,
  },
  pre: {
    backgroundColor: '#ced8e6ff',
    color: '#c9d1d9',
    borderRadius: '8px',
    fontSize: '14px',
    fontFamily: monoFont,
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
        wrapLongLines={true}
        PreTag="div"
        className={styles.codeBlock}
      >
        {snippet}
      </SyntaxHighlighter>
    </div>
  );
};

export default SnippetContainer;
