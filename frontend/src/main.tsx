import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';
import { App as AppAnt, ConfigProvider, ThemeConfig } from 'antd';
import { queryClient } from '@utils/queryClient';
import { QueryClientProvider } from '@tanstack/react-query';
import { LanguageProvider } from '@components/language-switcher/LanguageProvider';
import { ThemeProvider } from '@components/theme-switcher/ThemeProvider';
import { HeaderBarProvider } from '@components/header-bar/HeaderBarContext';
import { NavigationBarProvider } from '@components/navigation-bar/NavigationContext';
import { VehicleProvider } from '@components/select-vehicle/VehicleContext';
import UpdateNotification from '@components/update-notification/UpdateNotification';
import AppRoutes from './utils/Routes';
import '@ant-design/v5-patch-for-react-19';
import '@assets/styles/styles.scss';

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
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <NavigationBarProvider>
              <HeaderBarProvider>
                <LanguageProvider>
                  <VehicleProvider>
                    <AppRoutes />
                    <UpdateNotification />
                  </VehicleProvider>
                </LanguageProvider>
              </HeaderBarProvider>
            </NavigationBarProvider>
          </ThemeProvider>
        </QueryClientProvider>
      </ConfigProvider>
    </AppAnt>
  </StrictMode>
);
