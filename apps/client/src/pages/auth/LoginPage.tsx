import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Card, Typography } from 'antd';
import LoginForm from './LoginForm';
import CodeForm from './CodeForm';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [tokenMode, setTokenMode] = useState<boolean>(false);

  return (
    <Card title={tokenMode ? 'Enter Code' : 'Login'}>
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
    </Card>
  );
};

export default LoginPage;
