import React, { useState } from 'react';
import LoginForm from './LoginForm';
import CodeForm from './CodeForm';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [tokenMode, setTokenMode] = useState<boolean>(false);

  return (
    <div style={{maxWidth: 300, display: 'flex', justifyContent: 'center', margin: '0 auto'}}>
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
