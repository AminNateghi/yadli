import React from 'react';
import { Outlet } from 'react-router';
import { NavBar } from 'antd-mobile';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useHeaderBarContext } from '../../components/header-bar/HeaderBarContext';
import NavigationBar from '../../components/navigation-bar/NavigationBar';

const MainLayout: React.FC = () => {
  const { title, leftButtons, rightButtons } = useHeaderBarContext();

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
          right={rightButtons}
          left={leftButtons}
        >
          {title}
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
