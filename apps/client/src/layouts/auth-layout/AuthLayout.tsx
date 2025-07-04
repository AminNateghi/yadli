// import View from '@components/view/View';
import React from 'react';
import { Outlet } from 'react-router';
import { NavBar } from 'antd-mobile';
import { LanguageSwitcher } from '@components/language-switcher/LanguageSwitcher';
import { useTranslation } from '@components/language-switcher/useTranslation';

const AuthLayout: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div style={{ width: '100%' }}>
      <NavBar backIcon={<LanguageSwitcher />}>{t('app.name')}</NavBar>

      <div
        style={{
          padding: '10px',
          flex: 1,
        }}
      >
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
