'use client';

import { useTranslations } from 'next-intl';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { useAppSelector } from '@/shared/store';
import { ResponseStatus } from '@/entities/request';
import { Loader } from '@/shared/ui';
import { myCustomTheme } from '../SnippetContainer/SnippetContainer';
import styles from './Response.module.css';

const Response = () => {
  const t = useTranslations('Response');
  const { apiData, apiError, apiIsLoading, responseStatus } = useAppSelector(
    (state) => state.requestSlice
  );
  console.log('new api data', apiData);

  return (
    <div className={styles['response-container']}>
      <div className={styles['response-head']}>
        <h3 className={styles['resp-head']}>{t('head')}</h3>
        <ResponseStatus />
      </div>
      <div className={styles.response}>
        {apiIsLoading && <Loader />}
        {responseStatus === 'FETCH_ERROR' ? (
          <p className={styles['not-send']}>{t('notSend')}</p>
        ) : (
          <SyntaxHighlighter
            language="json"
            style={myCustomTheme}
            showLineNumbers={true}
            wrapLines={true}
            wrapLongLines={true}
            PreTag="div"
            className={styles.codeBlock}
          >
            {apiData === null ? '' : JSON.stringify(apiData, null, 2)}
          </SyntaxHighlighter>
        )}
      </div>
    </div>
  );
};

export default Response;
