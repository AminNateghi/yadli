import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Alert, Button, Form, Input, Space } from 'antd';
import { setRefreshToken, setToken } from '@utils/authUtils';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useLogin, useVerifyCode } from '@services/authQuery';
import { showMessage } from '@utils/commonUtils';
import { appRoute } from '@utils/appRouter';
import { VerifyCodeDto } from '@shared/dist';
import { queryClient } from '@utils/queryClient';

interface Props {
  email: string;
}

const CodeForm: React.FC<Props> = ({ email }) => {
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [timer, setTimer] = useState<number>(180);
  const [isTimerActive, setIsTimerActive] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  // queries
  const { mutate: send, isPending: loading } = useVerifyCode();
  const { mutate: sendAgain, isPending: loadingAgain } = useLogin();

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;

    if (isTimerActive && timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsTimerActive(false);
    }

    // Cleanup function to clear the interval
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [timer, isTimerActive]);

  // events
  const onFinish = (values: VerifyCodeDto) => {
    setErrorMessage(null);
    send(
      { email: email, code: Number(values.code) },
      {
        onSuccess: res => {
          if (res?.accessToken) {
            setToken(res.accessToken, true);
            setRefreshToken(res.refreshToken, true);
            showMessage({ content: t('message.welcome'), status: 'info' });
            queryClient.invalidateQueries({ queryKey: ['vehicles'] });
            navigate(appRoute.tab.report);
          } else {
            setErrorMessage(t('login.codeIncorrect'));
          }
        },
      }
    );
  };

  const handleResend = () => {
    sendAgain(
      { email: email },
      {
        onSuccess: () => {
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
      layout='horizontal'
      onFinish={onFinish}
      requiredMark={false}
    >
      <Space
        align='center'
        orientation='vertical'
      >
        <h2>{t('login.codeTitle')}</h2>
        <h4>{t('login.codeSubTitle')}</h4>
      </Space>

      <Form.Item
        name='code'
        extra={
          errorMessage ? (
            <Alert
              type='error'
              title={errorMessage}
              style={{ marginTop: 10 }}
            />
          ) : null
        }
        rules={[{ required: true, message: t('message.required') }]}
      >
        <Input
          autoFocus
          maxLength={5}
          dir='ltr'
          style={{ width: '100%' }}
          type='number'
        />
      </Form.Item>

      <Form.Item>
        <Button
          block
          type='primary'
          htmlType='submit'
          loading={loading}
        >
          {t('login.loginButton')}
        </Button>
      </Form.Item>
      {!isTimerActive && (
        <Form.Item>
          <Button
            block
            onClick={handleResend}
            loading={loadingAgain}
          >
            {t('login.sendAgain')}
          </Button>
        </Form.Item>
      )}

      {isTimerActive && timer > 0 && (
        <div style={{ textAlign: 'center', marginTop: 8 }}>
          {t('login.timerMessage').replace('{0}', timer.toString())}
        </div>
      )}
    </Form>
  );
};

export default CodeForm;
