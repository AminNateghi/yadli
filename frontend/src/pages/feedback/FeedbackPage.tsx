import { Button, Collapse, Divider, Flex, Space, Spin, Tag, Typography } from 'antd';
import type { CollapseProps } from 'antd';
import { useEffect, useState } from 'react';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { appRoute } from '@utils/appRouter';
import { useNavigate } from 'react-router';
import { Menu } from '@components/menu/Menu';
import { useFeedbackMarkAsRead, useFeedbacks } from '@services/feedbackQuery';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import EmptyFeedback from './EmptyFeedback';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/fa';
import dayjs from 'dayjs';
dayjs.extend(relativeTime);

const { Text } = Typography;

const FeedbackPage: React.FC = () => {
  const navigate = useNavigate();
  const [animationRef] = useAutoAnimate();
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
              {item.status == 'Sent' && <Tag color='blue'>{tString(`feedbackType.${item.status}`)}</Tag>}
              {item.status == 'Read' && <Tag color='orange'>{tString(`feedbackType.${item.status}`)}</Tag>}
              {item.status == 'Responded' && <Tag color='green'>{tString(`feedbackType.${item.status}`)}</Tag>}
              {item.status == 'Closed' && <Tag color='default'>{tString(`feedbackType.${item.status}`)}</Tag>}
            </Flex>
          ),
          children: (
            <>
              <Space
                orientation='vertical'
                style={{ width: '100%' }}
              >
                <Flex justify='flex-end'>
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
                  <>
                    <Space orientation='vertical'>
                      <Text>
                        <Tag>
                          {dayjs(item.createdAt)
                            .locale(language == 'en' ? 'en' : 'fa')
                            .toNow(true)}{' '}
                          {t('timelineTab.ago')}
                        </Tag>
                      </Text>
                      <Text>{item.feedback}</Text>
                    </Space>
                    <Divider size='small' />
                    <Space orientation='vertical'>
                      <Text>
                        <Tag>
                          {dayjs(item.updatedAt)
                            .locale(language == 'en' ? 'en' : 'fa')
                            .toNow(true)}{' '}
                          {t('timelineTab.ago')}
                        </Tag>
                      </Text>
                      <Text>{item.response}</Text>
                    </Space>
                  </>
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
        ref={animationRef}
        items={dataSource}
        expandIconPlacement='end'
      />
    </Spin>
  );
};

export default FeedbackPage;
