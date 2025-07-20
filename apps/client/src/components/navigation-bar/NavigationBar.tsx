import { Button, Flex } from 'antd';
import { useLocation, useNavigate } from 'react-router';
import { AddIcon } from '@assets/icons/AddIcon';
import { BookIcon } from '@assets/icons/BookIcon';
import { HistoryIcon } from '@assets/icons/HistoryIcon';
import { useTranslation } from '@components/language-switcher/useTranslation';
import appRoute from '@utils/appRouter';

const NavigationBar: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const pathName = useLocation().pathname;

  const tabs = [
    {
      key: 'dashboard',
      title: t('navigation.dashboard'),
      icon: <BookIcon />,
      path: appRoute.tab.dashboard,
    },
    {
      key: 'operation',
      title: t('navigation.operation'),
      icon: <AddIcon />,
      path: appRoute.tab.operation,
    },
    {
      key: 'timeline',
      title: t('navigation.timeline'),
      icon: <HistoryIcon />,
      path: appRoute.tab.timeline,
    },
  ];

  const handleRouter = (route: string) => {
    navigate(route);
  };

  return (
    <Flex
      align='center'
      justify='space-between'
      style={{
        width: '100%',
        height: '100%',
        padding: '0 10px',
      }}
    >
      {tabs.map(item => (
        <Button
          key={item.key}
          type={pathName === item.path ? 'primary' : 'text'}
          onClick={() => handleRouter(item.path)}
          icon={item.icon}
        >
          {item.title}
        </Button>
      ))}
    </Flex>
  );
};

export default NavigationBar;
