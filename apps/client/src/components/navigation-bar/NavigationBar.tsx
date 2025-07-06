import { TabBar } from 'antd-mobile';
import { useLocation, useNavigate } from 'react-router';
import { AddIcon } from '@assets/icons/AddIcon';
import { BookIcon } from '@assets/icons/bbookIcon';
import { HistoryIcon } from '@assets/icons/HistoryIcon';
import { useTranslation } from '@components/language-switcher/useTranslation';
import appRoute from '@utils/app-router';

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
      key: 'vehicle',
      title: t('navigation.vehicle'),
      icon: <AddIcon />,
      path: appRoute.tab.vehicle,
    },
    {
      key: 'timeline',
      title: t('navigation.timeline'),
      icon: <HistoryIcon />,
      path: appRoute.tab.timeline,
    },
  ];

  const handleRouter = (route: string) => {
    console.log(route);

    navigate(route);
  };

  return (
    <TabBar
      activeKey={pathName}
      onChange={value => handleRouter(value)}
    >
      {tabs.map(item => (
        <TabBar.Item
          key={item.path}
          icon={item.icon}
          title={item.title}
        />
      ))}
    </TabBar>
  );
};

export default NavigationBar;
