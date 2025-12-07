'use client';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect, useRef } from 'react';
import MyInput from '@/shared/ui/MyInput/MyInput';
import './SignUpForm.css';

type FormData = {
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
};

const schema = z
  .object({
    email: z.string().email('incorrect email'),
    username: z
      .string()
      .min(4, 'Username must be at least 4 characters')
      .max(12, 'Username must be at least 12 characters'),
    password: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .max(16, 'Password must be at least 16 characters')
      .refine((password) => /[A-Z]/.test(password), {
        message: 'Password must contain at least one uppercase letter',
      })
      .refine((password) => /[a-z]/.test(password), {
        message: 'Password must contain at least one lowercase letter',
      })
      .refine((password) => /[0-9]/.test(password), {
        message: 'Password must contain at least one number',
      }),
    confirmPassword: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .max(16, 'Password must be at least 16 characters'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

const SignUpForm = () => {
  const t = useTranslations('Registration');
  const {
    register,
    formState: { errors, isValid },
    handleSubmit,
    setError,
    setValue,
    setFocus,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'onBlur',
  });

  const password = useRef<HTMLInputElement>(null);
  const confirmPassword = useRef<HTMLInputElement>(null);

  const onSubmit = (data: FormData) => {
    console.log(data);

  };

  const showPassword = () => {
  };

  return (
    <div className="form-container">
      <h2>{t('head')}</h2>
      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label htmlFor="workEmail">{t('workEmail')}</label>
          <MyInput
            type="email"
            id="workEmail"
            autoComplete="email"
            placeholder={t('placeholders.workEmail')}
            {...register('email')}
          />
          {errors.email && (
            <span className="error-message">{errors.email.message}</span>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="username">{t('username')}</label>
          <MyInput
            type="text"
            id="username"
            autoComplete="new-username"
            placeholder={t('placeholders.username')}
            {...register('username')}
          />
          {errors.username && (
            <span className="error-message">{errors.username.message}</span>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="password">{t('password')}</label>
          <MyInput
            type="password"
            id="password"
            autoComplete="new-password"
            placeholder={t('placeholders.password')}
            {...register('password')}
          />
          {errors.password && (
            <span className="error-message">{errors.password.message}</span>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="confirmPassword">{t('confirmPassword')}</label>
          <MyInput
            type="password"
            id="confirmPassword"
            autoComplete="new-password"
            placeholder={t('placeholders.confirmPassword')}
            {...register('confirmPassword')}
          />
          {errors.confirmPassword && (
            <span className="error-message">
              {errors.confirmPassword.message}
            </span>
          )}
        </div>
        <input className="submit" type="submit" value={t('submitValue')} />
      </form>
    </div>
  );
};

export default SignUpForm;
