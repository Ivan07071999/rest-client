import { InputHTMLAttributes } from 'react';
import styles from './MyInput.module.css';

const MyInput = ({ ...props }: InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <input {...props}  className={styles['custom-input']}/>
  );
};

export default MyInput;
