import { Button, Form, Input } from 'antd';
import { useLogin } from '@services/authQuery';
import type { PanelLoginDto } from '@shared/dist';
import { showMessage } from '@utils/commonUtils';

interface Props {
  onSuccess: (email: string) => void;
}

const LoginForm: React.FC<Props> = ({ onSuccess }) => {
  const [form] = Form.useForm<PanelLoginDto>();

  // queries
  const { mutate: send, isPending } = useLogin();

  // events
  const onFinish = (values: PanelLoginDto) => {
    send(values, {
      onSuccess: res => {
        if (res == 200) onSuccess(values.userName);
      },
      onError: () => {
        showMessage({
          status: 'warning',
          content: 'Username or password is not correct!',
        });
      },
    });
  };

  return (
    <Form
      form={form}
      name='login_form'
      onFinish={onFinish}
      layout='horizontal'
    >
      <h4>Yadli Panel</h4>

      <Form.Item
        label='User Name'
        name='userName'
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
        name='password'
        rules={[{ required: true, message: 'Required' }]}
      >
        <Input
          autoComplete='false'
          dir='ltr'
          type='password'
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
          Submit
        </Button>
      </Form.Item>
    </Form>
  );
};

export default LoginForm;
