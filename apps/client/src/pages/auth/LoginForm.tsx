import { Button, Form, Input } from 'antd';
import { useLogin } from '@services/auth/authClient';
import { ILogin } from '../../../../domain/src';

interface Props {
  onSuccess: (email: string) => void;
}

const LoginForm: React.FC<Props> = ({ onSuccess }) => {
  const [form] = Form.useForm();


  // queries
  const { send } = useLogin();

  // events
  const onFinish = (values: ILogin) => {
    send({ email: values.email }).then((res) => {
      console.log(res);

      if (res == 200) onSuccess(values.email);
    });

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
        rules={[
          { required: true, message: 'Required!' },
          { type: 'email', message: 'Please enter a valid email!' },
        ]}
      >
        <Input autoFocus />
      </Form.Item>

      <Form.Item>
        <Button
          type='primary'
          htmlType='submit'
          block
        >
          Submit
        </Button>
      </Form.Item>
    </Form>
  );
};

export default LoginForm;
