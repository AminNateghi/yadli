import { Button, Form, Input } from 'antd';
const LoginPage: React.FC = () => {
  const [form] = Form.useForm();

  const handleSubmit = () => {};

  return (
    <Form
      form={form}
      name='login_form'
      onFinish={handleSubmit}
      layout='vertical'
    >
      <h2>Yadli Panel</h2>

      <Form.Item
        label='User'
        name='user'
        rules={[{ required: true, message: 'Required' }]}
      >
        <Input
          autoFocus
          autoComplete='false'
          dir='ltr'
          onInput={e => e.currentTarget.value.toLowerCase()}
        />
      </Form.Item>
      <Form.Item
        label='Password'
        name='pass'
        rules={[{ required: true, message: 'Required' }]}
      >
        <Input
          autoComplete='false'
          dir='ltr'
          type={'password'}
          onInput={e => e.currentTarget.value.toLowerCase()}
        />
      </Form.Item>

      <Form.Item>
        <Button
          type='primary'
          htmlType='submit'
          // loading={isPending}
          block
        >
          Login
        </Button>
      </Form.Item>
    </Form>
  );
};

export default LoginPage;
