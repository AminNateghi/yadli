import { Button, Form, Input, Toast } from 'antd-mobile';
import { useEffect, useState } from 'react';
import { useLogin, useVerifyCode } from '@services/auth/authClient';
import { IVerifyCode } from '../../../../domain/src';
import { setRefreshToken, setToken } from '@utils/authUtils';
import { useNavigate } from 'react-router';
import appRoute from '@utils/app-router';

interface Props {
  email: string;
}

const CodeForm: React.FC<Props> = ({ email }) => {
  const [form] = Form.useForm();
  const [timer, setTimer] = useState<number>(60);
  const [isTimerActive, setIsTimerActive] = useState<boolean>(true);
  const navigate = useNavigate();

  // queries
  const { send, loading, data } = useVerifyCode();
  const { send: sendAgain, loading: loadingAgain } = useLogin();

  useEffect(() => {
    if (isTimerActive && timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);

      return () => clearInterval(interval);
    } else if (timer === 0) {
      setIsTimerActive(false);
    }
  }, [timer, isTimerActive]);

  // events
  const onFinish = (values: IVerifyCode) => {
    console.log(values, email);

    send({ email: email, code: values.code }).then(res => {
      console.log(res);

      if (res?.accessToken) {
        setToken(res.accessToken, true);
        setRefreshToken(res.refreshToken, true);
        Toast.show({ content: 'Welcome back!', position: 'top' });

        navigate(appRoute.home);
      } else {
        Toast.show({ content: 'code not current', position: 'top' });
      }
    });
  };

  const handleResend = () => {
    sendAgain({ email: email }).then(res => {
      setTimer(60);
      setIsTimerActive(true);
    });
  };

  return (
    <Form
      form={form}
      name='token_form'
      onFinish={onFinish}
      layout='vertical'
    >
      <Form.Item
        label='Code'
        name='code'
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>

      <Form.Item>
        <Button
          block
          loading={loading}
        >
          Log in
        </Button>
      </Form.Item>

      {!isTimerActive && (
        <Button
          onClick={handleResend}
          block
          loading={loadingAgain}
        >
          Send again
        </Button>
      )}

      {isTimerActive && timer > 0 && (
        <div style={{ textAlign: 'center', marginTop: 8 }}>Resend available in {timer} seconds</div>
      )}
    </Form>
  );
};

export default CodeForm;
