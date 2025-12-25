'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useAppDispatch, useAppSelector } from '@/features/hooks/redux';
import { requestSlice } from '@/shared/store/reducers/requestSlice';
import img from '../../../../public/content_copy_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.png';
import styles from './Snippet.module.css';

const SnippetHead = () => {
  const t = useTranslations();
  const { snippets, currentSnippet, snippet } = useAppSelector(
    (state) => state.requestSlice
  );
  const { setSnippet } = requestSlice.actions;
  const dispatch = useAppDispatch();

  const handleSnippetChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedMethod = event.target.value;
    const selectedSnippet = snippets.find(
      (snippet) => snippet.methodName === selectedMethod
    );
    if (selectedSnippet) {
      dispatch(setSnippet(selectedSnippet));
    }
  };

  const handleCopySnippet = async () => {
    await navigator.clipboard.writeText(snippet);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.head}>{t('snippetCode')}</h2>
      <div className={styles['buttons-container']}>
        <button className={styles.button} onClick={handleCopySnippet}>
          <Image src={img} alt="copy" />
        </button>
        <select
          className={styles.select}
          name="selectType"
          onChange={handleSnippetChange}
          value={currentSnippet.methodName}
        >
          {snippets.map((snippet) => (
            <option key={snippet.methodName} value={snippet.methodName}>
              {snippet.methodName}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default SnippetHead;
