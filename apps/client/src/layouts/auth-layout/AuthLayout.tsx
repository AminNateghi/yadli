import React from 'react';
import { Outlet } from 'react-router';
import { LanguageSwitcher } from '@components/language-switcher/LanguageSwitcher';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { Layout } from 'antd';

const { Header, Content } = Layout;


const AuthLayout: React.FC = () => {
  const { t } = useTranslation();
  return (
    <Layout  style={{ minHeight: '100vh' }}>
      {/*
        Header component from Ant Design.
        We use flexbox for alignment:
        - display: 'flex' to enable flex properties.
        - alignItems: 'center' to vertically center items.
        - justifyContent: 'space-between' to push the title to the left and LanguageSwitcher to the right.
        - backgroundColor: '#fff' sets a white background for the header.
        - padding: '0 20px' provides horizontal padding.
      */}
      <Header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 20px',
          backgroundColor: '#fff',
          borderBottom: '1px solid #f0f0f0', // Optional: adds a subtle border at the bottom of the header
        }}
      >
        {/* The application name acts as the title in the header */}
        <div style={{ fontSize: '18px', fontWeight: 'bold' }}>
          {t('app.name')}
        </div>
        {/* The LanguageSwitcher component is placed on the right side of the header */}
        <LanguageSwitcher />
      </Header>

      {/*
        Content component from Ant Design.
        This will contain the main content of your layout, rendered by <Outlet />.
        - padding: '20px' adds spacing around the content.
        - flex: 1 ensures this content area expands to fill available vertical space.
      */}
      <Content style={{ padding: '20px', flex: 1 }}>
        <Outlet />
      </Content>
    </Layout>
  );
};

export default AuthLayout;
