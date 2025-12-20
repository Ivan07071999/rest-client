'use client';

import HeaderItem from '../HeaderItem/HeaderItem';
import styles from './RequestContainer.module.css';

const RequestContainer = () => {
  return (
    <div className={styles['request-wrapper']}>
      <HeaderItem />
    </div>
  );
};

export default RequestContainer;
