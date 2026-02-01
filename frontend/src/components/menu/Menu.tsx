import React, { useState } from 'react';
import { Badge, Button, Divider, Drawer, Flex, Skeleton, Space } from 'antd';
import { DotsIcon } from '@assets/icons/DotsIcon';
import { ThemeSwitcher } from '@components/theme-switcher/ThemeSwitcher';
import { useNavigate } from 'react-router';
import { LanguageSwitcher } from '@components/language-switcher/LanguageSwitcher';
import { appRoute } from '@utils/appRouter';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { logout } from '@utils/authUtils';
import { useUserProfile } from '@services/userQuery';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { EditIcon } from '@assets/icons/EditIcon';
import { BellIcon } from '@assets/icons/BellIcon';
import { ChatIcon } from '@assets/icons/ChatIcon';
import { CarIcon } from '@assets/icons/CarIcon';
import { LogOutIcon } from '@assets/icons/LogOutIcon';
import { ChartIcon } from '@assets/icons/ChartIcon';
import { CalculatorIcon } from '@assets/icons/CalculatorIcon';
import { HistoryIcon } from '@assets/icons/HistoryIcon';
import { ChatPlusIcon } from '@assets/icons/ChatPlusIcon';
import { YadliIcon } from '@assets/icons/YadliIcon';

export const Menu: React.FC = () => {
  const { shouldNotify, shouldReminder, shouldFeedback } = useHeaderBarContext();
  const { t, language } = useTranslation();
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  // query
  const { data: dataProfile, isLoading } = useUserProfile(true);

  const handleNavigate = (path: string) => {
    setVisible(false);
    navigate(path);
  };

  const handleExit = () => {
    logout();
  };

  const DrawerHeader = () =>
    isLoading ? (
      <Skeleton.Input active />
    ) : (
      <Flex
        align='center'
        justify='space-between'
      >
        {dataProfile?.displayName ?? t('profile.emptyCaption')}
        <Button
          variant='text'
          type='text'
          icon={<EditIcon size={18} />}
          onClick={() => handleNavigate(appRoute.page.userProfile)}
        />
      </Flex>
    );

  return (
    <>
      <Button
        type='text'
        onClick={() => setVisible(true)}
      >
        <Badge dot={shouldReminder || shouldFeedback || shouldNotify}>
          <DotsIcon />
        </Badge>
      </Button>

      <Drawer
        open={visible}
        title={DrawerHeader()}
        placement={language == 'en' ? 'left' : 'right'}
        closable
        onClose={() => setVisible(false)}
      >
        <Space
          orientation='vertical'
          style={{ width: '100%' }}
        >
          <Button
            type='text'
            color={'red'}
            icon={
              <Badge dot={shouldNotify}>
                <ChatIcon />
              </Badge>
            }
            onClick={() => handleNavigate(appRoute.page.notifications)}
          >
            {t('menu.notification')}
          </Button>

          <Button
            type='text'
            icon={
              <Badge dot={shouldReminder}>
                <BellIcon />
              </Badge>
            }
            onClick={() => handleNavigate(appRoute.page.reminders)}
          >
            {t('menu.reminders')}
          </Button>
          <Button
            type='text'
            icon={<CarIcon />}
            onClick={() => handleNavigate(appRoute.page.vehicles)}
          >
            {t('menu.vehicleManagement')}
          </Button>

          <Divider style={{ margin: 0 }} />
          <Button
            type='text'
            icon={<ChartIcon />}
            onClick={() => handleNavigate(appRoute.tab.report)}
          >
            {t('navigation.report')}
          </Button>
          <Button
            type='text'
            icon={<CalculatorIcon />}
            onClick={() => handleNavigate(appRoute.tab.operation)}
          >
            {t('navigation.operation')}
          </Button>
          <Button
            type='text'
            icon={<HistoryIcon />}
            onClick={() => handleNavigate(appRoute.tab.timeline)}
          >
            {t('navigation.timeline')}
          </Button>

          <Divider style={{ margin: 0 }} />
          <ThemeSwitcher />
          <LanguageSwitcher type='text' />
          <Divider style={{ margin: 0 }} />

          <Button
            type='text'
            icon={
              <Badge dot={shouldFeedback}>
                <ChatPlusIcon />
              </Badge>
            }
            onClick={() => handleNavigate(appRoute.page.feedbacks)}
          >
            {t('menu.feedback')}
          </Button>
          <Button
            type='text'
            icon={<YadliIcon />}
            onClick={() => handleNavigate(appRoute.page.about)}
          >
            {t('menu.about')}
          </Button>
          <Divider style={{ margin: 0 }} />
          <Button
            type='text'
            variant='link'
            color='red'
            icon={<LogOutIcon color='red' />}
            onClick={handleExit}
          >
            {t('menu.signOut')}
          </Button>
        </Space>
      </Drawer>
    </>
  );
};
