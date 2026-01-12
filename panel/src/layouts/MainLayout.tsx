import React from 'react';
import { Layout } from 'antd';
import { Outlet } from 'react-router';
import { HeaderBar } from '../components/header-bar/HeaderBar';

const { Header, Content } = Layout;

export const MainLayout: React.FC = () => {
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
          backgroundColor: 'var(--ant-layout-footer-bg)',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        }}
      >
        <HeaderBar />
      </Header>

      <Content
        style={{
          padding: '15px 10px',
          flex: 1,
          overflowY: 'auto',
        }}
      >
        <Outlet />
      </Content>
    </Layout>
  );
};
