import { Button, Collapse, Flex, Space, Spin, Tag } from 'antd';
import { CollapseProps, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { Menu } from '@components/menu/Menu';
import {
  useNotificationDelete,
  useNotificationMarkAsRead,
  useNotifications,
} from '@services/notification/notificationQuery';
import EmptyNotification from './EmptyNotification';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/fa';
dayjs.extend(relativeTime);

const NotificationPage: React.FC = () => {
  const { t, language } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const [dataSource, setDataSource] = useState<CollapseProps['items']>([]);

  // query
  const { data: dataNotification, isLoading } = useNotifications(true);
  const { mutate: serviceMarkAsRead, isPending } = useNotificationMarkAsRead();
  const { mutate: serviceDelete, isPending: isPendingDelete } = useNotificationDelete();

  useEffect(() => {
    setTitle(t('notifications.title'));
    setLeftButtons(<Menu />);
    setRightButtons(<></>);
  }, []);

  const handleMarkAsRead = (notifyId: string) => {
    serviceMarkAsRead({ id: notifyId });
  };

  const handleDelete = (id: string) => {
    serviceDelete({ id: id });
  };

  useEffect(() => {
    if (dataNotification?.success && dataNotification.data) {
      let items: CollapseProps['items'] = [];
      dataNotification?.data?.map(notify => {
        items.push({
          key: notify.id,
          label: (
            <Flex
              align='center'
              justify='space-between'
            >
              <Space>
                {!notify.isRead && (
                  <Tag
                    color='green'
                    variant='outlined'
                  >
                    {t('message.new')}
                  </Tag>
                )}
                {notify.title}
              </Space>
              <Typography.Text>
                {dayjs(notify.dateTime)
                  .locale(language == 'en' ? 'en' : 'fa')
                  .toNow(true)}{' '}
                {t('timelineTab.ago')}
              </Typography.Text>
            </Flex>
          ),
          children: notify.message ? (
            <Flex
              align='center'
              justify='space-between'
            >
              <Typography.Text>{notify.message}</Typography.Text>

              {!notify.isRead ? (
                <Button
                  size='small'
                  loading={isPending}
                  onClick={() => handleMarkAsRead(notify.id)}
                >
                  {t('notifications.isRead')}
                </Button>
              ) : (
                <Button
                  color='red'
                  type='primary'
                  variant='outlined'
                  size='small'
                  loading={isPendingDelete}
                  onClick={() => handleDelete(notify.id)}
                >
                  {t('message.delete')}
                </Button>
              )}
            </Flex>
          ) : (
            t('message.noDate')
          ),
        });
      });
      setDataSource(items);
    }
  }, [dataNotification]);

  if (dataNotification?.data?.length! <= 0) {
    return <EmptyNotification />;
  }

  return (
    <>
      <Spin spinning={isLoading}>
        <Collapse
          items={dataSource}
          expandIconPlacement='end'
        />
      </Spin>
    </>
  );
};

export default NotificationPage;
