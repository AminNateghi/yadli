import dayjs from 'dayjs';
import { useEffect } from 'react';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Menu } from '@components/menu/Menu';
import { useNavigateFunction } from '@utils/navigationUtils';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useUserProfile, useUserProfileUpdate } from '@services/userQuery';
import { Button, Form, Input, Spin } from 'antd';
import { showMessage } from '@utils/commonUtils';
import { appRoute } from '@utils/appRouter';
import { UserResponseDto } from '@shared/dist';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import relativeTime from 'dayjs/plugin/relativeTime';
import NotifyButton from '@components/menu/NotifyButton';
import 'dayjs/locale/fa';
dayjs.extend(relativeTime);

const ProfilePage: React.FC = () => {
  const navigate = useNavigateFunction();
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { setNavigationVisible } = useNavigationBarContext();

  const [form] = Form.useForm<UserResponseDto>();

  // query
  const { data: dataSource, isFetching } = useUserProfile(true);
  const { mutate: save, isPending } = useUserProfileUpdate();

  useEffect(() => {
    setTitle(t('profile.title'));
    setLeftButtons(<Menu />);
    setRightButtons(<NotifyButton />);
    setNavigationVisible(false);
  }, []);

  useEffect(() => {
    if (dataSource) {
      form.setFieldsValue({ ...dataSource });
    }
  }, [dataSource]);

  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        save(
          {
            displayName: values.displayName!,
            firstName: values.firstName!,
            lastName: values.lastName!,
            mobile: values.mobile!,
          },
          {
            onSettled() {
              showMessage({ content: t('message.toastSave'), status: 'success' });
              navigate(appRoute.tab.report);
            },
            onError() {
              showMessage({ content: t('message.toastError'), status: 'error' });
            },
          }
        );
      })
      .catch(() => {
        showMessage({ content: t('message.validationFailed'), status: 'warning' });
      });
  };

  return (
    <Spin spinning={isFetching}>
      <Form
        form={form}
        layout='horizontal'
        requiredMark={false}
        labelCol={{ xs: { span: 6 }, sm: { span: 6 } }}
        wrapperCol={{ xs: { span: 18 }, sm: { span: 18 } }}
        onFinish={handleSave}
        disabled={isPending}
      >
        <Form.Item
          label={t('profile.firstName')}
          name={'firstName'}
          rules={[{ required: true, message: t('message.required') }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label={t('profile.lastName')}
          name={'lastName'}
          rules={[{ required: true, message: t('message.required') }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label={t('profile.displayName')}
          name={'displayName'}
          rules={[{ required: true, message: t('message.required') }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label={t('profile.email')}
          name={'email'}
        >
          <Input
            disabled
            style={{ direction: 'ltr' }}
          />
        </Form.Item>
        <Form.Item
          label={t('profile.mobile')}
          name={'mobile'}
        >
          <Input style={{ direction: 'ltr' }} />
        </Form.Item>

        <Button
          block
          htmlType='submit'
          type='primary'
          loading={isPending}
        >
          {t('message.save')}
        </Button>
      </Form>
    </Spin>
  );
};

export default ProfilePage;
