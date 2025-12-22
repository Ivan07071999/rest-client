'use client';

import { useTranslations } from 'next-intl';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { useAppSelector } from '@/features/hooks/redux';
import Loader from '@/shared/ui/Loader/Loader';
import { myCustomTheme } from '../SnippetContainer/SnippetContainer';
import styles from './Response.module.css';

const Response = () => {
  const t = useTranslations('Response');
  // const { inputValue } = useAppSelector((state) => state.requestSlice);
  // const { data, isError, isLoading } = useFetchByUrlQuery(inputValue, {
  //   skip: !inputValue,
  // });
  const { apiData, apiError, apiIsLoading } = useAppSelector(
    (state) => state.requestSlice
  );

  return (
    <div className={styles['response-container']}>
      <div className={styles['response-head']}>
        <h3 className={styles['resp-head']}>{t('head')}</h3>
        <span className={styles.badge}>{apiError ? '500' : '200 OK'}</span>
      </div>
      <div className={styles.response}>
        {!apiData && ''}
        {apiIsLoading && <Loader />}
        <SyntaxHighlighter
          language="json"
          style={myCustomTheme}
          showLineNumbers={true}
          wrapLines={true}
          PreTag="div"
          className={styles.codeBlock}
        >
          {apiError ? '' : JSON.stringify(apiData, null, 2)}
        </SyntaxHighlighter>
      </div>
    </div>
  );

  // const t = useTranslations('Response');
  // const { inputValue } = useAppSelector((state) => state.requestSlice);
  // const { data, isError, isLoading } = useFetchByUrlQuery(inputValue, {
  //   skip: !inputValue,
  // });

  // return (
  //   <div className={styles['response-container']}>
  //     <div className={styles['response-head']}>
  //       <h3 className={styles['resp-head']}>{t('head')}</h3>
  //       <span className={styles.badge}>{isError ? '500' : '200 OK'}</span>
  //     </div>
  //     <div className={styles.response}>
  //       {!data && ''}
  //       {isLoading && <Loader />}
  //       <SyntaxHighlighter
  //         language="json"
  //         style={myCustomTheme}
  //         showLineNumbers={true}
  //         wrapLines={true}
  //         PreTag="div"
  //         className={styles.codeBlock}
  //       >
  //         {isError ? '' : JSON.stringify(data, null, 2)}
  //       </SyntaxHighlighter>
  //     </div>
  //   </div>
  // );
};

export default Response;
