import React from 'react';
import { Outlet } from 'react-router';
import { NavBar } from 'antd-mobile';
import NavigationBar from '../../components/navigation-bar/NavigationBar';
import { LanguageSwitcher } from '@components/language-switcher/LanguageSwitcher';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { Menu } from '../../components/menu/Menu';

const MainLayout: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div
      style={{
        display: 'flex',
        width: '100%',
        minHeight: '100vh',
        flexDirection: 'column',
        overflowX: 'hidden',
      }}
    >
      <div style={{ flex: 0, borderBottom: '1px solid var(--color-line)' }}>
        <NavBar
          backIcon={null}
          back={null}
          right={<LanguageSwitcher />}
          left={<Menu />}
        >
          {t('app.name')}
        </NavBar>
      </div>
      <div
        style={{
          padding: '10px',
          flex: 1,
        }}
      >
        <Outlet />
      </div>
      <div
        style={{
          flex: 0,
          borderTop: '1px solid var(--color-line)',
        }}
      >
        <NavigationBar />
      </div>
    </div>
  );
};

export default MainLayout;
