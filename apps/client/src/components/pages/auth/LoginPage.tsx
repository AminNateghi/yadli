import React from 'react';
import { Form, Input, Button, Card, Typography } from 'antd';

const { Title } = Typography;

interface LoginFormValues {
  username: string;
  password: string;
}

const LoginPage: React.FC = () => {
  const [form] = Form.useForm();

  const onFinish = (values: LoginFormValues) => {
    console.log('Received values of form: ', values);
    // You can add your API call or authentication logic here
  };

  return (
    <Card title={<Title level={3}>Login</Title>}>
      <Form
        form={form}
        name='login_form'
        onFinish={onFinish}
        scrollToFirstError
      >
        {/* Username Field */}
        <Form.Item
          name='username'
          rules={[{ required: true, message: 'Please input your username!' }]}
        >
          <Input placeholder='Username' />
        </Form.Item>

        {/* Password Field */}
        <Form.Item
          name='password'
          rules={[{ required: true, message: 'Please input your password!' }]}
        >
          <Input.Password placeholder='Password' />
        </Form.Item>

        {/* Submit Button */}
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
