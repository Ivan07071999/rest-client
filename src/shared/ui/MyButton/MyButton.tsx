import { ReactNode, ButtonHTMLAttributes } from 'react';
import styles from './MyButton.module.css';

const MyButton = ({
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
}) => {
  return (
    <button {...props} className={styles['custom-button']}>
      {children}
    </button>
  );
};

export default MyButton;
