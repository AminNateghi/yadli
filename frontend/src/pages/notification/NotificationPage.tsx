import { Button, Collapse, Flex, Spin } from 'antd';
import { CollapseProps, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { Menu } from '@components/menu/Menu';
import { useNotificationMarkAsRead, useNotifications } from '@services/notification/notificationQuery';
import EmptyNotification from './EmptyNotification';

const NotificationPage: React.FC = () => {
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const [dataSource, setDataSource] = useState<CollapseProps['items']>([]);

  // query
  const { data, isLoading, isError } = useNotifications(true);
  const { mutate: markAsRead, isPending } = useNotificationMarkAsRead();

  useEffect(() => {
    setTitle(t('notifications.title'));
    setLeftButtons(<Menu />);
    setRightButtons(<></>);
  }, []);

  const handleMarkAsRead = (notifyId: string) => {
    markAsRead({ id: notifyId });
  };

  useEffect(() => {
    if (data?.success && data.data) {
      let items: CollapseProps['items'] = [];
      data?.data?.map(notify => {
        items.push({
          key: notify.id,
          label: notify.title,
          children: notify.message ? (
            <Flex
              align='center'
              justify='space-between'
            >
              <Typography.Text>{notify.message}</Typography.Text>
              {!notify.isRead && (
                <Button
                  loading={isPending}
                  onClick={() => handleMarkAsRead(notify.id)}
                >
                  {t('notifications.isRead')}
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
  }, [data]);

  if (data?.data?.length === 0 && !isLoading && !isError) {
    return <EmptyNotification />;
  }

  return (
    <>
      <Spin spinning={isLoading}>
        <Collapse
          items={dataSource}
          expandIconPosition='end'
        />
      </Spin>
    </>
  );
};

export default NotificationPage;
