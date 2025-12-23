'use client';

import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { useAppDispatch, useAppSelector } from '@/features/hooks/redux';
import { requestSlice } from '@/shared/store/reducers/requestSlice';
import { isValidJsonString } from '@/features/validation/validation';
import styles from './BodyContainer.module.css';

const BodyContainer = () => {
  const dispatch = useAppDispatch();
  const { setBody, setErrorJSON } = requestSlice.actions;
  const { body, bodyType } = useAppSelector((state) => state.requestSlice);

  const handleSetBody = (value: string) => {
    if (value === '') return;

    if (isValidJsonString(value) && bodyType === 'JSON') {
      dispatch(setErrorJSON('JSON'));
    } else {
      dispatch(setErrorJSON("TEXT"));
    }
    dispatch(setBody(value));
  };

  return (
    <div className={styles.body}>
      <CodeMirror
        value={body}
        extensions={[javascript({ jsx: true })]}
        theme={oneDark}
        className={styles.editor}
        onChange={handleSetBody}
      />
    </div>
  );
};

export default BodyContainer;
