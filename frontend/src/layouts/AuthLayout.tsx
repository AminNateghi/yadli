import React from 'react';
import { Outlet } from 'react-router';
import { Layout } from 'antd';
import { HeaderBar } from '@components/header-bar/HeaderBar';

const { Header, Content } = Layout;

export const AuthLayout: React.FC = () => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 10px',
          height: '60px',
          backgroundColor: 'var(--ant-color-bg-base)',
        }}
      >
        <HeaderBar />
      </Header>

      <Content style={{ padding: '20px', flex: 1 }}>
        <Outlet />
      </Content>
    </Layout>
  );
};
