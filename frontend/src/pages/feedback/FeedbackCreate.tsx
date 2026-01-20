import { useEffect } from 'react';
import { Alert, Button, Form, Input, Space, Typography } from 'antd';
import { appRoute } from '@utils/appRouter';
import { useNavigateFunction } from '@utils/navigationUtils';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { useFeedbackCreate } from '@services/feedbackQuery';
import { showMessage } from '@utils/commonUtils';
import { FeedbackCreateDto } from '@shared/dist';
import { ArrowIcon } from '@assets/icons/ArrowIcon';

const FeedbackCreate: React.FC = () => {
  const navigate = useNavigateFunction();
  const { t, language } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const [form] = Form.useForm<FeedbackCreateDto>();

  // query
  const { mutate: save, isPending } = useFeedbackCreate();

  useEffect(() => {
    setTitle(t('feedback.createTitle'));
    setLeftButtons(
      <Button
        type='link'
        onClick={() => navigate(appRoute.page.feedbacks)}
        icon={<ArrowIcon rotate={language == 'en' ? 180 : 0} />}
      />
    );
    setRightButtons(<></>);
    setNavigationVisible(false);
  }, []);

  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        save(
          {
            feedback: values.feedback,
          },
          {
            onSettled() {
              showMessage({ content: t('message.toastSave'), status: 'success' });
              navigate(appRoute.page.feedbacks);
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
    <Form
      form={form}
      onFinish={handleSave}
      disabled={isPending}
    >
      <Alert
        type='success'
        style={{ marginBottom: 16 }}
        description={
          <Space
            size={1}
            orientation='vertical'
          >
            <Typography.Text>{t('feedback.createInfo1')}</Typography.Text>
            <Typography.Text>{t('feedback.createInfo2')}</Typography.Text>
            <Typography.Text>{t('feedback.createInfo3')}</Typography.Text>
            <Typography.Text>{t('feedback.createInfo4')}</Typography.Text>
            <Typography.Text>{t('feedback.createInfo5')}</Typography.Text>
            <Typography.Text>{t('feedback.createInfo6')}</Typography.Text>
            <Typography.Text>{t('feedback.createInfo7')}</Typography.Text>
          </Space>
        }
      />

      <Form.Item
        name='feedback'
        rules={[{ required: true, message: t('message.required') }]}
      >
        <Input.TextArea
          placeholder={t('feedback.textPlaceholder')}
          rows={5}
        />
      </Form.Item>

      <Button
        block
        htmlType='submit'
        type='primary'
        loading={isPending}
      >
        {t('feedback.submitButton')}
      </Button>
    </Form>
  );
};

export default FeedbackCreate;
