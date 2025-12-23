'use client';

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useEffect, useState } from 'react';
import { getSnippet } from '@/features/requests/snippets';
import { useAppSelector } from '@/features/hooks/redux';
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
  const { inputValue, currentMethod, currentSnippet, body } = useAppSelector(
    (state) => state.requestSlice
  );
  const { headers } = useAppSelector((state) => state.itemsSlice);

  const [snippet, setSnippet] = useState<string>('');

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
        setSnippet(result);
      } catch (error) {
        if (error instanceof Error) {
          console.error('Failed to load snippet', error.message);
          setSnippet('Failed to load snippet');
        }
      }
    };
    loadSnippet();
  }, [
    body,
    currentMethod,
    currentSnippet.language,
    currentSnippet.method,
    headers,
    inputValue,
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
