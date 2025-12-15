'use client';

import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import MyInput from '@/shared/ui/MyInput/MyInput';
import './SignUpForm.css';
import GoogleButton from '@/shared/ui/MailButton/GoogleButton';

type FormData = {
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
  agreement: boolean;
};

const FunctionSchema = () => {
  const t = useTranslations('Registration.validation');

  const schema = z
    .object({
      email: z.email({ message: t('email') }).refine((value) => {
        const atIndex = value.indexOf('@');
        return (
          atIndex > 0 &&
          atIndex < value.length - 1 &&
          value.indexOf('@', atIndex + 1) === -1
        );
      }),
      username: z.string().min(4, t('username.min')).max(12, t('username.max')),
      password: z
        .string()
        .min(6, t('password.min'))
        .max(16, t('password.max'))
        .refine((password) => /[A-Z]/.test(password), {
          message: t('password.uppercase'),
        })
        .refine((password) => /[a-z]/.test(password), {
          message: t('password.uppercase'),
        })
        .refine((password) => /[0-9]/.test(password), {
          message: t('password.numbers'),
        }),
      confirmPassword: z
        .string()
        .min(6, t('confirmPassword.min'))
        .max(16, t('confirmPassword.max')),
      agreement: z.boolean().refine((val) => val === true, {
        message: t('agreement'),
      }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t('matchPassword'),
      path: ['confirmPassword'],
    });

  return schema;
};

const SignUpForm = () => {
  const router = useRouter();
  const t = useTranslations('Registration');
  const {
    register,
    formState: { errors, isValid },
    handleSubmit,
  } = useForm<FormData>({
    resolver: zodResolver(FunctionSchema()),
    mode: 'onChange',
  });

  const [passwordType, setPasswordType] = useState<string>('password');
  const [errorContainer, setErrorContainer] = useState<string>('');

  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          username: data.username,
          password: data.password,
          history: [],
        }),
      });

      const result = await response.json();
      console.log('result', result);

      if (!response.ok) {
        console.log('!res.ok');
        setErrorContainer('User was register');
        return;
      }

      const res = await signIn('credentials', {
        email: data.email,
        //username: data.username,
        password: data.password,
        redirect: false,
      });

      if (res && !res.error) {
        router.push('/profile');
      } else {
        console.log(res?.error, 'Ошибка регистрации');
      }
    } catch (err) {
      console.error('Ошибка сети:', err);
    }
  };

  const handleShowPassword = () => {
    setPasswordType((prevType) =>
      prevType === 'password' ? 'text' : 'password'
    );
  };

  return (
    <div className="form-container">
      <h2>{t('signUpHead')}</h2>
      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label className="group-label" htmlFor="workEmail">
            {t('workEmail')}
          </label>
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
          <label className="group-label" htmlFor="username">
            {t('username')}
          </label>
          <MyInput
            type="text"
            id="username"
            autoComplete="username"
            placeholder={t('placeholders.username')}
            {...register('username')}
          />
          {errors.username && (
            <span className="error-message">{errors.username?.message}</span>
          )}
        </div>
        <div className="form-group">
          <div className="pass-container">
            <label className="group-label" htmlFor="password">
              {t('password')}
            </label>
            <small className="toggler" onClick={handleShowPassword}>
              {t('showPassword')}
            </small>
          </div>
          <MyInput
            type={passwordType}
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
          <div className="pass-container">
            <label className="group-label" htmlFor="confirmPassword">
              {t('confirmPassword')}
            </label>
          </div>
          <MyInput
            type={passwordType}
            id="confirmPassword"
            autoComplete="confirmPassword"
            placeholder={t('placeholders.password')}
            {...register('confirmPassword')}
          />
          {errors.confirmPassword && (
            <span className="error-message">
              {errors.confirmPassword?.message}
            </span>
          )}
        </div>
        <div className="agreement-container">
          <label className="container">
            {t('agreement')}
            <input type="checkbox" {...register('agreement')} />
            <div className="checkmark"></div>
          </label>
          {errors.agreement && (
            <span className="error-message">{errors.agreement.message}</span>
          )}
          <div className="error-message">{errorContainer}</div>
        </div>
        <input
          className="submit"
          type="submit"
          value={t('submitValue')}
          disabled={!isValid}
          style={{
            opacity: !isValid ? 0.5 : 1,
            cursor: !isValid ? 'not-allowed' : 'pointer',
            pointerEvents: !isValid ? 'none' : 'auto',
          }}
        />
      </form>
      <GoogleButton>{t('GoogleButton.signUp')}</GoogleButton>
    </div>
  );
};

export default SignUpForm;
