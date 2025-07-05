import { BellIcon } from '@assets/icons/BellIcon';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { LanguageSwitcher } from '@components/language-switcher/LanguageSwitcher';
import { Menu } from '@components/menu/Menu';
import { useEffect } from 'react';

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
