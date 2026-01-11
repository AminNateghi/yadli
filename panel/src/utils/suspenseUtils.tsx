import { Spin } from 'antd';
import React, { Suspense } from 'react';

export const suspenseUtils = (component: React.ReactElement) => {
  return (
    <Suspense
      fallback={
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <Spin />
        </div>
      }
    >
      {component}
    </Suspense>
  );
};
