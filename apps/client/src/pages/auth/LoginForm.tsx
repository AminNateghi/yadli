import { Button, Form, Input } from 'antd-mobile';
import { useLogin } from '@services/auth/authQuery';
import { ILogin } from '../../../../domain/src';
import { useTransition } from 'react';
import { useTranslation } from '@components/language-switcher/useTranslation';

interface Props {
  onSuccess: (email: string) => void;
}

const LoginForm: React.FC<Props> = ({ onSuccess }) => {
  const { t } = useTranslation();
  const [form] = Form.useForm();

  // queries
  const { mutate: send } = useLogin();

  // events
  const onFinish = (values: ILogin) => {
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
      mode='card'
      requiredMarkStyle='none'
    >
      <Form.Header>
        <h2>{t('login.title')}</h2>
        <h4>{t('login.subTitle')}</h4>
      </Form.Header>
      <Form.Item
        name='email'
        label={t('login.email')}
        rules={[
          { required: true, message: t('message.required') },
          { type: 'email', message: t('message.emailMessage') },
        ]}
      >
        <Input autoFocus />
      </Form.Item>

      <Form.Item>
        <Button
          color='primary'
          fill='outline'
          block
          type='submit'
        >
          {t('login.submit')}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default LoginForm;
