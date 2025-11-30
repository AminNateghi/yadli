import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';
import { App as AppAnt } from 'antd';
import { queryClient } from '@utils/queryClient';
import { QueryClientProvider } from '@tanstack/react-query';
import { LanguageProvider } from '@components/language-switcher/LanguageProvider';
import { ThemeProvider } from '@components/theme-switcher/ThemeProvider';
import { HeaderBarProvider } from '@components/header-bar/HeaderBarContext';
import { NavigationBarProvider } from '@components/navigation-bar/NavigationContext';
import { VehicleProvider } from '@components/select-vehicle/VehicleContext';
import { Workbox } from 'workbox-window';
import UpdateNotification from '@components/update-notification/UpdateNotification';
import AppRoutes from './utils/Routes';
import '@ant-design/v5-patch-for-react-19';
import '@assets/styles/styles.scss';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <StrictMode>
    <AppAnt>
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
    </AppAnt>
  </StrictMode>
);

// Register Service Worker
if ('serviceWorker' in navigator) {
  const wb = new Workbox('/sw.js'); // Note: Vite build this to /sw.js in dist

  wb.addEventListener('installed', (event: any) => {
    if (event.isUpdate) {
      if (confirm('New content is available! Click OK to refresh.')) {
        window.location.reload();
      }
    }
  });

  wb.register();
}
