import React, { useEffect, useState } from 'react';
import LoginForm from './LoginForm';
import CodeForm from './CodeForm';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { LanguageSwitcher } from '@components/language-switcher/LanguageSwitcher';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [tokenMode, setTokenMode] = useState<boolean>(false);
  const { setLeftButtons, setRightButtons, setTitle } = useHeaderBarContext();

  useEffect(() => {
    setTitle('');
    setLeftButtons(<LanguageSwitcher type='icon' />);
    setRightButtons(<></>);
  }, []);

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
        <img
          src='/yadli-logo.png'
          width='100px'
        />
      </div>
      <div style={{ maxWidth: 300, display: 'flex', justifyContent: 'center', margin: '0 auto' }}>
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
    </>
  );
};

export default LoginPage;
