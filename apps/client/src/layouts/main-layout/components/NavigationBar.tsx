import { HomeIcon } from '@assets/icons/HomeIcon';
import { Segmented, Space, TabBar } from 'antd-mobile';

const NavigationBar: React.FC = () => {
  const tabs = [
    {
      key: 'home',
      title: 'Home',
      icon: <HomeIcon />,

    },
    {
      key: 'todo',
      title: 'Add',
      icon: <HomeIcon />,
    },
    {
      key: 'timeline',
      title: 'Timeline',
      icon: <HomeIcon />,
    },
  ];

  return (
    <TabBar>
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
