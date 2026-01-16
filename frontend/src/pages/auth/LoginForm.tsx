import { Button, Form, Input, Space } from 'antd';
import { useLogin } from '@services/auth/authQuery';
import type { LoginDto } from '@shared/dist';
import { useTranslation } from '@components/language-switcher/useTranslation';

interface Props {
  onSuccess: (email: string) => void;
}

const LoginForm: React.FC<Props> = ({ onSuccess }) => {
  const { t } = useTranslation();
  const [form] = Form.useForm();

  // queries
  const { mutate: send, isPending } = useLogin();

  // events
  const onFinish = (values: LoginDto) => {
    send(
      { email: values.email },
      {
        onSuccess: res => {
          if (res == 200) onSuccess(values.email);
        },
      }
    );
  };

  return (
    <Form
      form={form}
      name='login_form'
      onFinish={onFinish}
      layout='horizontal'
    >
      <Space
        align='center'
        orientation='vertical'
      >
        <h2>{t('login.loginTitle')}</h2>
        <h4>{t('login.loginSubTitle')}</h4>
      </Space>
      <Form.Item
        name='email'
        rules={[
          { required: true, message: t('message.required') },
          { type: 'email', message: t('message.emailMessage') },
        ]}
      >
        <Input
          autoFocus
          autoComplete='false'
          dir='ltr'
          onInput={e => e.currentTarget.value.toLowerCase()}
        />
      </Form.Item>

      <Form.Item>
        <Button
          type='primary'
          htmlType='submit'
          loading={isPending}
          block
        >
          {t('login.submitButton')}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default LoginForm;
