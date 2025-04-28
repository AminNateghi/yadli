import React from 'react';
import { Col, Layout, Row } from 'antd';
import { Outlet } from 'react-router';

const AuthLayout: React.FC = () => {
  return (
    <Layout
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
      }}
    >
      <Outlet />
    </Layout>
  );
};

export default AuthLayout;
