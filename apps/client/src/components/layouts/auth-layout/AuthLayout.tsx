import React from 'react';
import { Col, Layout, Row } from 'antd';
import { Outlet } from 'react-router';

const AuthLayout: React.FC = () => {
  return (
    <Layout>
      <Row
        align={'middle'}
        justify={'space-around'}
      >
        <Col>
          <Outlet />
        </Col>
      </Row>
    </Layout>
  );
};

export default AuthLayout;
