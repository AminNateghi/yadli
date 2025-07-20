import React from 'react';
import { Outlet } from 'react-router';
import { LanguageSwitcher } from '@components/language-switcher/LanguageSwitcher';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { Layout } from 'antd';

const { Header, Content } = Layout;

const AuthLayout: React.FC = () => {
  const { t } = useTranslation();
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 10px',
          height: '60px',
          backgroundColor: 'var(--ant-color-bg-base)',
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 'bold' }}>{t('app.name')}</div>
        <LanguageSwitcher type='icon' />
      </Header>

      <Content style={{ padding: '20px', flex: 1 }}>
        <Outlet />
      </Content>
    </Layout>
  );
};

export default AuthLayout;
