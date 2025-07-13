import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';
import { App as AppAnt, ConfigProvider } from 'antd';
import { LanguageProvider } from '@components/language-switcher/LanguageProvider';
import { ThemeProvider } from '@components/theme/ThemeProvider';
import { HeaderBarProvider } from '@components/header-bar/HeaderBarContext';
import AppRoutes from './utils/Routes';
import '@assets/styles/styles.scss';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <StrictMode>
    <AppAnt>
      <ConfigProvider>
        <ThemeProvider>
          <HeaderBarProvider>
            <LanguageProvider>
              <AppRoutes />
            </LanguageProvider>
          </HeaderBarProvider>
        </ThemeProvider>
      </ConfigProvider>
    </AppAnt>
  </StrictMode>
);
