import React from 'react';
import { Outlet } from 'react-router';
import { Layout } from 'antd';

const { Content } = Layout;

export const AuthLayout: React.FC = () => {
  return (
    <Layout style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Content
        style={{
          padding: '20px',
          flex: 1,
        }}
      >
        <Outlet />
      </Content>
    </Layout>
  );
};
