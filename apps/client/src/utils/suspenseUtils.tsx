import { DotLoading } from 'antd-mobile';
import React, { Suspense } from 'react';

export const suspenseUtils = (component: React.ReactElement) => {
  return (
    <Suspense
      fallback={
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <DotLoading />
        </div>
      }
    >
      {component}
    </Suspense>
  );
};
