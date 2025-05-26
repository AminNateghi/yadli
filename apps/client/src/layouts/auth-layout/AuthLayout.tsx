import View from '@components/view/View';
import React from 'react';
import { Outlet } from 'react-router';

const AuthLayout: React.FC = () => {
  return (
    <View>
      <Outlet />
    </View>
  );
};

export default AuthLayout;
