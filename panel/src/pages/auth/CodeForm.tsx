import { useNavigate } from 'react-router';
import { Button, Form, Input, Space } from 'antd';
import { removeTokens, setRefreshToken, setToken } from '@utils/authUtils';
import { useVerifyCode } from '@services/authQuery';
import { showMessage } from '@utils/commonUtils';
import { appRoute } from '@utils/appRouter';
import { PanelVerifyCodeDto } from '@shared/dist';

interface Props {
  email: string;
}

const CodeForm: React.FC<Props> = ({ email }) => {
  const [form] = Form.useForm<PanelVerifyCodeDto>();
  const navigate = useNavigate();

  // queries
  const { mutate: send, isPending: loading } = useVerifyCode();

  // events
  const onFinish = (values: PanelVerifyCodeDto) => {
    send(
      { userName: email, code: Number(values.code) },
      {
        onSuccess: res => {
          if (res?.accessToken) {
            setToken(res.accessToken, true);
            setRefreshToken(res.refreshToken, true);
            showMessage({ content: 'Welcome', status: 'success' });
            navigate(appRoute.page.dashboard);
          } else {
            showMessage({
              status: 'warning',
              content: 'Code incorrect!',
            });
          }
        },
        onError: () => {
          showMessage({
            status: 'error',
            content: 'Code incorrect!',
          });
        },
      }
    );
  };

  const handleBack = () => {
    removeTokens();
    window.location.reload();
  };

  return (
    <Form
      form={form}
      name='token_form'
      layout='horizontal'
      onFinish={onFinish}
      requiredMark={false}
    >
      <Space>
        <Button
          onClick={() => handleBack()}
          size='small'
          color='red'
        >
          {'<'}
        </Button>
        <h4>Enter Code:</h4>
      </Space>

      <Form.Item
        label='Code'
        name='code'
        rules={[{ required: true, message: 'Required!' }]}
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
          Login
        </Button>
      </Form.Item>
    </Form>
  );
};

export default CodeForm;
