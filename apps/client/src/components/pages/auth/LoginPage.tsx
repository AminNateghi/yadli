import React from 'react';
import { Form, Input, Button, Card, Typography } from 'antd';

const { Title } = Typography;

interface LoginFormValues {
  email: string;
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
        layout='vertical'
      >
        {/* Username Field */}
        <Form.Item
          name='email'
          label='Email'
          rules={[{ required: true, message: 'Please input your username!' }]}
        >
          <Input />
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
