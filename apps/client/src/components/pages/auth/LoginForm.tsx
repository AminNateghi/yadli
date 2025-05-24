import { Button, Form, Input } from 'antd';
import { ILogin } from '../../../../../domain/src';
// import { ILogin } from '@yadli';
import { useLogin } from '@/services/auth/authClient';

const LoginForm: React.FC = () => {
  const [form] = Form.useForm();

  // queries
  const { send } = useLogin();

  // events
  const onFinish = (values: ILogin) => {
    send({ email: values.email }).then(res => console.log(res));
  };

  return (
    <Form
      form={form}
      name='login_form'
      onFinish={onFinish}
      scrollToFirstError
      layout='vertical'
    >
      <Form.Item
        name='email'
        label='Email'
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>

      <Form.Item>
        <Button
          type='primary'
          htmlType='submit'
          block
        >
          Log in
        </Button>
      </Form.Item>
    </Form>
  );
};

export default LoginForm;
