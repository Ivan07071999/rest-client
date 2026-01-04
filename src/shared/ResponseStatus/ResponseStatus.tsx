import { useTranslations } from 'next-intl';
import { useAppSelector } from '@/features/hooks/redux';
import styles from './ResponseStatus.module.css';

const ResponseStatus = () => {
  const t = useTranslations('statusCode');
  const { responseStatus } = useAppSelector((state) => state.requestSlice);
  console.log('resp status', responseStatus);

  const statusPrefix = responseStatus ? responseStatus.toString()[0] : '0';
  const statusStyleClass = styles[`status-${statusPrefix}`];

  return (
    <>
      {responseStatus === 'FETCH_ERROR' ? (
        ''
      ) : (
        <span className={`${styles.badge} ${statusStyleClass}`}>
          {responseStatus} {t(`${responseStatus}`)}
        </span>
      )}
    </>
  );
};

export default ResponseStatus;
