import React, { useState } from 'react';
import LoginForm from './LoginForm';
import CodeForm from './CodeForm';
import { useTranslation } from '@components/language-switcher/useTranslation';

const LoginPage: React.FC = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState<string>('');
  const [tokenMode, setTokenMode] = useState<boolean>(false);

  return (
    <div style={{ marginTop: '3rem' }}>
      {tokenMode ? (
        <>
          <h2>{t('login.title')}</h2>
          <h4>{t('login.subTitle')}</h4>
        </>
      ) : (
        <>
          <h2>{t('login.title')}</h2>
          <h4>{t('login.subTitle')}</h4>
        </>
      )}
      {tokenMode ? (
        <CodeForm email={email} />
      ) : (
        <LoginForm
          onSuccess={email => {
            setEmail(email);
            setTokenMode(true);
          }}
        />
      )}
    </div>
  );
};

export default LoginPage;
