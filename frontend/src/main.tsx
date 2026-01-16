import * as ReactDOM from 'react-dom/client';
import { App as AppAnt } from 'antd';
import { queryClient } from '@utils/queryClient';
import { QueryClientProvider } from '@tanstack/react-query';
import { LanguageProvider } from '@components/language-switcher/LanguageProvider';
import { ThemeProvider } from '@components/theme-switcher/ThemeProvider';
import { HeaderBarProvider } from '@components/header-bar/HeaderBarContext';
import { NavigationBarProvider } from '@components/navigation-bar/NavigationContext';
import { VehicleProvider } from '@components/select-vehicle/VehicleContext';
import { ReminderProvider } from '@pages/reminder/ReminderContext';
import UpdateNotification from '@components/update-notification/UpdateNotification';
import AppRoutes from './utils/Routes';
import '@assets/styles/styles.scss';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <AppAnt>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <NavigationBarProvider>
          <HeaderBarProvider>
            <LanguageProvider>
              <VehicleProvider>
                <ReminderProvider>
                  <AppRoutes />
                  <UpdateNotification />
                </ReminderProvider>
              </VehicleProvider>
            </LanguageProvider>
          </HeaderBarProvider>
        </NavigationBarProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </AppAnt>
);
