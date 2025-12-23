import { Collapse, Flex, Spin } from 'antd';
import type { CollapseProps } from 'antd';
import { useEffect, useState } from 'react';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { Menu } from '@components/menu/Menu';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useNotifications } from '@services/notification/notificationQuery';
import EmptyNotification from './EmptyNotification';

const NotificationPage: React.FC = () => {
  const { t } = useTranslation();
  const { setTitle, setLeftButtons } = useHeaderBarContext();
  const [dataSource, setDataSource] = useState<CollapseProps['items']>([]);

  // query
  const { data, isLoading, isError } = useNotifications(true);

  useEffect(() => {
    setTitle(t('notifications.title'));
    setLeftButtons(<Menu />);
  }, []);

  useEffect(() => {
    if (data?.success && data.data) {
      let items: CollapseProps['items'] = [];
      data?.data?.map(notify => {
        items.push({
          key: notify.id,
          label: (
            <Flex
              justify='space-between'
              align='center'
            >
              {notify.title}
            </Flex>
          ),
          children: <></>,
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
      <SelectVehicle />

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
