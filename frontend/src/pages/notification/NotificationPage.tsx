import { Collapse, Spin } from 'antd';
import { CollapseProps, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { Menu } from '@components/menu/Menu';
import { useNotifications } from '@services/notification/notificationQuery';
import EmptyNotification from './EmptyNotification';

const NotificationPage: React.FC = () => {
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const [dataSource, setDataSource] = useState<CollapseProps['items']>([]);

  // query
  const { data, isLoading, isError } = useNotifications(true);

  useEffect(() => {
    setTitle(t('notifications.title'));
    setLeftButtons(<Menu />);
    setRightButtons(<></>);
  }, []);

  useEffect(() => {
    if (data?.success && data.data) {
      let items: CollapseProps['items'] = [];
      data?.data?.map(notify => {
        items.push({
          key: notify.id,
          label: notify.title,
          children: notify.message ? <Typography.Text>{notify.message}</Typography.Text> : t('message.noDate'),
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
