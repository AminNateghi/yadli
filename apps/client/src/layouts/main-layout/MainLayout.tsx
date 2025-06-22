import React from 'react';
import { Outlet } from 'react-router';
import NavigationBar from './components/NavigationBar';
import { NavBar } from 'antd-mobile';
import { LanguageSwitcher } from '@components/language-switcher/LanguageSwitcher';
import { useTranslation } from '@components/language-switcher/useTranslation';

const MainLayout: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div
      style={{
        // position: 'relative',
        display: 'flex',
        width: '100%',
        minHeight: '100vh',
        flexDirection: 'column',
        // justifyContent: 'space-between',
        // background: '#fff',
        overflowX: 'hidden',
      }}
    >
      <div style={{ flex: 0, borderBottom: '1px solid #e2e2e2' }}>
        <NavBar backIcon={null} back={null} right={<LanguageSwitcher />}>{t('app.name')}</NavBar>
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
          borderTop: '1px solid #e2e2e2',
        }}
      >
        <NavigationBar />
      </div>
    </div>
  );
};

export default MainLayout;
