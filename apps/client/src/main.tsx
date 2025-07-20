import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';
import { App as AppAnt, ConfigProvider, ThemeConfig } from 'antd';
import { LanguageProvider } from '@components/language-switcher/LanguageProvider';
import { ThemeProvider } from '@components/theme/ThemeProvider';
import { HeaderBarProvider } from '@components/header-bar/HeaderBarContext';
import AppRoutes from './utils/Routes';
import '@assets/styles/styles.scss';
import { NavigationBarProvider } from '@components/navigation-bar/NavigationContext';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

const themeConfig: ThemeConfig = {
  token: {
    fontFamily: 'vazir',
  },
};

root.render(
  <StrictMode>
    <AppAnt>
      <ConfigProvider theme={themeConfig}>
        <ThemeProvider>
          <NavigationBarProvider>
            <HeaderBarProvider>
              <LanguageProvider>
                <AppRoutes />
              </LanguageProvider>
            </HeaderBarProvider>
          </NavigationBarProvider>
        </ThemeProvider>
      </ConfigProvider>
    </AppAnt>
  </StrictMode>
);
