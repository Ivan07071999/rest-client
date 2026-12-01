'use client';

import { useTranslations } from 'next-intl';
import { FormEventHandler, useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { MyInput } from '@/shared/ui';
import './SigninForm.css';
import GoogleButton from './GoogleButton';

const SigninForm = () => {
  const t = useTranslations('Registration');
  const router = useRouter();
  const [passwordType, setPasswordType] = useState<string>('password');
  const [error, setError] = useState<string>('');

  const handleShowPassword = () => {
    setPasswordType((prevType) =>
      prevType === 'password' ? 'text' : 'password'
    );
  };

  const handleSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    setError('');

    const formData = new FormData(event.currentTarget);

    const res = await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirect: false,
    });

    if (res && !res.error) {
      window.location.href = '/profile';
      //router.push('/profile');
    } else {
      setError('Incorrect login or password');
    }
  };

  return (
    <div className="form-container">
      <h2>{t('signinHead')}</h2>
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="group-label" htmlFor="workEmail">
            {t('workEmail')}
          </label>
          <MyInput
            type="email"
            id="workEmail"
            autoComplete="email"
            name="email"
            placeholder={t('placeholders.workEmail')}
          />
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
            name="password"
            autoComplete="curren-password"
            placeholder={t('placeholders.password')}
          />
        </div>
        <span className="error-message">{error}</span>
        <button className="submit" type="submit">
          Sign in
        </button>
      </form>
      <GoogleButton>{t('GoogleButton.signin')}</GoogleButton>
    </div>
  );
};

export default SigninForm;
