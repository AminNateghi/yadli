import React from 'react';
import { Layout } from 'antd';
import { Outlet } from 'react-router';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import HeaderBar from '@components/header-bar/HeaderBar';
import NavigationBar from '@components/navigation-bar/NavigationBar';

const { Header, Content, Footer } = Layout;

const MainLayout: React.FC = () => {
  const { navigationVisible } = useNavigationBarContext();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          position: 'sticky',
          width: '100%',
          height: 50,
          top: 0,
          zIndex: 3,
          padding: 0,
          margin: 0,
          backgroundColor: '#fff',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        }}
      >
        <HeaderBar />
      </Header>

      <Content
        style={{
          padding: '10px',
          flex: 1,
          overflowY: 'auto',
          backgroundColor: '#f0f2f5',
        }}
      >
        <Outlet />
      </Content>

      {navigationVisible && (
        <Footer
          style={{
            position: 'sticky',
            height: 50,
            bottom: 0,
            zIndex: 3,
            padding: 0,
            margin: 0,
            boxShadow: '0 -2px 8px rgba(0, 0, 0, 0.1)',
          }}
        >
          <NavigationBar />
        </Footer>
      )}
    </Layout>
  );
};

export default MainLayout;
