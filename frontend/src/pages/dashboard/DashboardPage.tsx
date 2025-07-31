import { useEffect } from 'react';
import { BellIcon } from '@assets/icons/BellIcon';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Menu } from '@components/menu/Menu';

const DashboardPage: React.FC = () => {
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();

  useEffect(() => {
    setTitle('dashboard');
    setLeftButtons(<Menu />);
    setRightButtons(<BellIcon />);
  }, []);

  return <>Dashboard page</>;
};

export default DashboardPage;
