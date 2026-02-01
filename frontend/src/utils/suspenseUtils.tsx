import { Spin } from 'antd';
import React, { Suspense } from 'react';
import PageTransition from './PageTransition';

export const suspenseUtils = (component: React.ReactElement) => {
  return (
    <Suspense
      fallback={
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <Spin />
        </div>
      }
    >
      <PageTransition pageKey={location.pathname}>{component}</PageTransition>
    </Suspense>
  );
};
