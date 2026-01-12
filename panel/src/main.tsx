import * as ReactDOM from 'react-dom/client';
import { App as AppAnt } from 'antd';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@utils/queryClient';
import { HeaderBarProvider } from '@components/header-bar/HeaderBarContext';
import AppRoutes from '@utils/Routes';
import '@assets/styles/styles.scss';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <AppAnt>
    <QueryClientProvider client={queryClient}>
      <HeaderBarProvider>
        <AppRoutes />
      </HeaderBarProvider>
    </QueryClientProvider>
  </AppAnt>
);
