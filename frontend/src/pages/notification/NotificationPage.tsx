import { Button, Collapse, Dropdown, Flex, MenuProps, Tag } from 'antd';
import { CollapseProps, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { Menu } from '@components/menu/Menu';
import {
  useNotificationDelete,
  useNotificationDeleteAll,
  useNotificationMarkAllAsRead,
  useNotificationMarkAsRead,
  useNotifications,
} from '@services/notificationQuery';
import EmptyNotification from './EmptyNotification';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/fa';
import { showMessage } from '@utils/commonUtils';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import { DotsIcon } from '@assets/icons/DotsIcon';
dayjs.extend(relativeTime);

const NotificationPage: React.FC = () => {
  const [animationRef] = useAutoAnimate();
  const { t, language } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const [dataSource, setDataSource] = useState<CollapseProps['items']>([]);

  // query
  const { data: dataNotification } = useNotifications(true);
  const { mutate: serviceMarkAsRead, isPending } = useNotificationMarkAsRead();
  const { mutate: serviceDelete, isPending: isPendingDelete } = useNotificationDelete();
  const { mutate: serviceDeleteAll, isPending: isPendingDeleteAll } = useNotificationDeleteAll();
  const { mutate: serviceMarkAll, isPending: isPendingMarkAll } = useNotificationMarkAllAsRead();

  const menuItems: MenuProps['items'] = [
    {
      label: t('notifications.markAllAsRead'),
      key: 'mark-all-as-read',
      onClick: () => serviceMarkAll(),
    },

    {
      label: t('notifications.deleteAll'),
      key: 'delete-all',
      danger: true,
      onClick: () => serviceDeleteAll(),
    },
  ];

  useEffect(() => {
    setTitle(t('notifications.title'));
    setLeftButtons(<Menu />);
    if (dataNotification?.data?.length! > 0) {
      setRightButtons(
        <Dropdown menu={{ items: menuItems }}>
          <Button loading={isPendingDeleteAll || isPendingMarkAll}>
            <DotsIcon
              rotate={90}
              size={16}
            />
          </Button>
        </Dropdown>
      );
    } else {
      setRightButtons(<></>);
    }
  }, [dataNotification]);

  const handleMarkAsRead = (notifyId: string) => {
    serviceMarkAsRead({ id: notifyId });
  };

  const handleDelete = (id: string) => {
    serviceDelete(
      { id: id },
      {
        onSettled: () => {
          showMessage({ status: 'success', content: t('message.toastDelete') });
        },
      }
    );
  };

  useEffect(() => {
    if (dataNotification?.success && dataNotification.data) {
      let items: CollapseProps['items'] = [];
      dataNotification?.data?.map(notify => {
        items.push({
          key: notify.id,
          label: (
            <Flex
              align='flex-start'
              justify='space-between'
            >
              {notify.title}

              {!notify.isRead && (
                <Tag
                  color='green'
                  variant='outlined'
                >
                  {t('message.new')}
                </Tag>
              )}
            </Flex>
          ),
          children: notify.message ? (
            <>
              <Flex
                justify='space-between'
                style={{ marginBottom: 16 }}
              >
                <Tag>
                  {dayjs(notify.dateTime)
                    .locale(language == 'en' ? 'en' : 'fa')
                    .toNow(true)}{' '}
                  {t('timelineTab.ago')}
                </Tag>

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

              <Typography.Text>{notify.message}</Typography.Text>
            </>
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
    <Collapse
      ref={animationRef}
      items={dataSource}
      expandIconPlacement='end'
    />
  );
};

export default NotificationPage;
