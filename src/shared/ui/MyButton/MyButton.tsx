import { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './MyButton.module.css';

type ButtonVariant = 'nav' | 'primary';

export function navControlClass(
  variant: ButtonVariant = 'nav',
  active = false,
  className?: string
) {
  return [
    styles.control,
    styles[variant],
    active ? styles.active : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');
}

const MyButton = ({
  children,
  variant = 'nav',
  active = false,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
  active?: boolean;
}) => {
  return (
    <button
      type="button"
      {...props}
      className={navControlClass(variant, active, className)}
    >
      {children}
    </button>
  );
};

export default MyButton;
