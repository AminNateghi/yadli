// import View from '@components/view/View';
import React from 'react';
import { Outlet } from 'react-router';
import { LanguageSwitcher } from '@components/language-switcher/LanguageSwitcher';

const AuthLayout: React.FC = () => {
  return (
    <>
      <Outlet />
      <LanguageSwitcher />
    </>
  );
};

export default AuthLayout;
