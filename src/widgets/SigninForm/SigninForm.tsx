'use client';

import { useTranslations } from 'next-intl';
import { FormEventHandler, useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import MyInput from '@/shared/ui/MyInput/MyInput';
import './SigninForm.css';
import GoogleButton from '@/shared/ui/MailButton/GoogleButton';

const SigninForm = () => {
  const t = useTranslations('Registration');
  const router = useRouter();
  const [passwordType, setPasswordType] = useState('password');

  const handleShowPassword = () => {
    setPasswordType((prevType) =>
      prevType === 'password' ? 'text' : 'password'
    );
  };

  const handleSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const res = await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirect: false,
    });

    if (res && res.error) {
      router.push('/profile');
    } else {
      console.log(res);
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
            autoComplete="new-password"
            placeholder={t('placeholders.password')}
          />
        </div>
        <button className="submit" type="submit">
          Sign in
        </button>
      </form>
      <GoogleButton>{t('GoogleButton.signin')}</GoogleButton>
    </div>
  );
};

export default SigninForm;
