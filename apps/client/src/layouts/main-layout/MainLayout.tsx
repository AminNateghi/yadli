import React from 'react';
import { Outlet } from 'react-router';
import NavigationBar from './components/NavigationBar';

const MainLayout: React.FC = () => {
  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        width: '100%',
        minHeight: '100vh',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#fff',
        overflowX: 'hidden',
      }}
    >
      <div
        style={{
          padding: 24,
          background: '#fff',
          borderRadius: 0,
        }}
      >
        <Outlet />
      </div>
      <div
        style={{
          padding: 4,
        }}
      >
        <NavigationBar />
      </div>
    </div>
  );
};

export default MainLayout;
