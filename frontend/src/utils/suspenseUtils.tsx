import React from 'react';
import PageTransition from './PageTransition';

export const suspenseUtils = (component: React.ReactElement) => {
  return <PageTransition pageKey={location.pathname}>{component}</PageTransition>;
};
