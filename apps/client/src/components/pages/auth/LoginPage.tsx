import React from 'react';
import { Form, Input, Button, Card, Typography } from 'antd';
import { useLogin } from '@/services/auth/authClient';

interface LoginFormValues {
  email: string;
}

const LoginPage: React.FC = () => {
  const [form] = Form.useForm();

  const { send } = useLogin();

  const onFinish = (values: LoginFormValues) => {
    console.log('Received values of form: ', values);
    // You can add your API call or authentication logic here

    send({ email: 'sss' }).then(res => console.log(res));
  };

  return (
    <Card title='Login'>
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
    </Card>
  );
};

export default LoginPage;
