import { Button, Collapse, Flex, Space, Spin, Typography } from 'antd';
import type { CollapseProps } from 'antd';
import { useEffect, useState } from 'react';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { appRoute } from '@utils/appRouter';
import { useNavigate } from 'react-router';
import { Menu } from '@components/menu/Menu';
import { useFeedbackMarkAsRead, useFeedbacks } from '@services/feedbackQuery';
import EmptyFeedback from './EmptyFeedback';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/fa';
import dayjs from 'dayjs';
dayjs.extend(relativeTime);

const { Text } = Typography;

const FeedbackPage: React.FC = () => {
  const navigate = useNavigate();
  const { t, tString, language } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const [dataSource, setDataSource] = useState<CollapseProps['items']>([]);

  // query
  const { data, isLoading, isError } = useFeedbacks(true);
  const { mutate: serviceMarkAsRead, isPending } = useFeedbackMarkAsRead();

  useEffect(() => {
    setTitle(t('feedback.listTitle'));
    setLeftButtons(<Menu />);
    setRightButtons(
      <Button
        variant='outlined'
        onClick={() => navigate(appRoute.page.feedbackCreate)}
      >
        {t('feedback.newButton')}
      </Button>
    );
  }, []);

  useEffect(() => {
    if (data?.success && data.data) {
      let items: CollapseProps['items'] = [];
      data?.data?.map(item => {
        items.push({
          key: item.id,
          label: (
            <Flex
              justify='space-between'
              align='center'
            >
              <Text
                ellipsis
                style={{ maxWidth: 180 }}
              >
                {item.feedback}
              </Text>
              <Text style={{ fontSize: 12 }}>{tString(`feedbackType.${item.status}`)}</Text>
            </Flex>
          ),
          children: (
            <>
              <Space
                orientation='vertical'
                style={{ width: '100%' }}
              >
                <Flex
                  align='center'
                  justify='space-between'
                >
                  <Text type='secondary'>
                    {dayjs(item.createdAt)
                      .locale(language == 'en' ? 'en' : 'fa')
                      .toNow(true)}{' '}
                    {t('timelineTab.ago')}
                  </Text>
                  {item.response && item.status !== 'Closed' && (
                    <Button
                      size='small'
                      loading={isPending}
                      onClick={() => handleMarkAsRead(item.id)}
                    >
                      {t('notifications.isRead')}
                    </Button>
                  )}
                </Flex>
                {item.response ? (
                  <Space orientation='vertical'>
                    <Text>{item.response}</Text>
                    <Text>
                      {dayjs(item.updatedAt)
                        .locale(language == 'en' ? 'en' : 'fa')
                        .toNow(true)}{' '}
                      {t('timelineTab.ago')}
                    </Text>
                  </Space>
                ) : (
                  <Text type='secondary'>{t('feedback.noResponse')}</Text>
                )}
              </Space>
            </>
          ),
        });
      });
      setDataSource(items);
    }
  }, [data]);

  const handleMarkAsRead = (notifyId: string) => {
    serviceMarkAsRead({ id: notifyId });
  };

  if (data?.data?.length === 0 && !isLoading && !isError) {
    return <EmptyFeedback />;
  }

  return (
    <Spin spinning={isLoading}>
      <Collapse
        items={dataSource}
        expandIconPlacement='end'
      />
    </Spin>
  );
};

export default FeedbackPage;
