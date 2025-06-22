import { TabBar } from 'antd-mobile';
import { useLocation, useNavigate } from 'react-router';
import { AddIcon } from '@assets/icons/AddIcon';
import { BookIcon } from '@assets/icons/bookIcon';
import { HistoryIcon } from '@assets/icons/HistoryIcon';
import { useTranslation } from '@components/language-switcher/useTranslation';

const NavigationBar: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const pathName = useLocation().pathname.replace('/app/', '');

  const tabs = [
    {
      key: 'dashboard',
      title: t('navigation.dashboard'),
      icon: <BookIcon />,
    },
    {
      key: 'vehicle',
      title: t('navigation.vehicle'),
      icon: <AddIcon />,
    },
    {
      key: 'timeline',
      title: t('navigation.timeline'),
      icon: <HistoryIcon />,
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
          key={item.key}
          icon={item.icon}
          title={item.title}
        />
      ))}
    </TabBar>
  );
};

export default NavigationBar;
