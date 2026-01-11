import React from 'react';
import { Layout } from 'antd';
import { Outlet } from 'react-router';
import { HeaderBar } from '../components/header-bar/HeaderBar';

const { Header, Content } = Layout;

export const MainLayout: React.FC = () => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header>
        <HeaderBar />
      </Header>

      <Content
        style={{
          padding: '10px 10px',
          flex: 1,
          overflowY: 'auto',
        }}
      >
        <Outlet />
      </Content>
    </Layout>
  );
};
