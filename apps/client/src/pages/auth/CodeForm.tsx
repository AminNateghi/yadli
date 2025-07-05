import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Button, Form, Input, Space, Toast } from 'antd-mobile';
import { IVerifyCode } from '../../../../domain/src';
import { setRefreshToken, setToken } from '@utils/authUtils';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useLogin, useVerifyCode } from '@services/auth/authQuery';
import appRoute from '@utils/app-router';

interface Props {
  email: string;
}

const CodeForm: React.FC<Props> = ({ email }) => {
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [timer, setTimer] = useState<number>(60);
  const [isTimerActive, setIsTimerActive] = useState<boolean>(true);
  const navigate = useNavigate();

  // queries
  const { mutate: send, isPending: loading } = useVerifyCode();
  const { mutate: sendAgain, isPending: loadingAgain } = useLogin();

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

    send(
      { email: email, code: values.code },
      {
        onSuccess: res => {
          console.log(res);

          if (res?.accessToken) {
            setToken(res.accessToken, true);
            setRefreshToken(res.refreshToken, true);
            Toast.show({ content: 'Welcome back!', position: 'top' });

            navigate(appRoute.tab.dashboard);
          } else {
            Toast.show({ content: 'code not current', position: 'top' });
          }
        },
      }
    );
  };

  const handleResend = () => {
    sendAgain(
      { email: email },
      {
        onSuccess: res => {
          setTimer(60);
          setIsTimerActive(true);
        },
      }
    );
  };

  return (
    <Form
      form={form}
      name='token_form'
      onFinish={onFinish}
      layout='horizontal'
      mode='card'
      requiredMarkStyle='none'
    >
      <Form.Header>
        <h2>{t('code.title')}</h2>
        <h4>{t('code.subTitle')}</h4>
      </Form.Header>
      <Form.Item
        label={t('code.title')}
        name='code'
        rules={[{ required: true, message: t('message.required') }]}
      >
        <Input type='number' />
      </Form.Item>

      <Form.Item>
        <Space
          direction='vertical'
          block
        >
          <Button
            block
            type='submit'
            fill='outline'
            color='primary'
            loading={loading}
          >
            {t('code.submit')}
          </Button>

          {!isTimerActive && (
            <Button
              onClick={handleResend}
              block
              loading={loadingAgain}
            >
              {t('code.sendAgain')}
            </Button>
          )}
        </Space>
      </Form.Item>

      {isTimerActive && timer > 0 && (
        <div style={{ textAlign: 'center', marginTop: 8 }}>
          {t('code.timerMessage').replace('{0}', timer.toString())}
        </div>
      )}
    </Form>
  );
};

export default CodeForm;
