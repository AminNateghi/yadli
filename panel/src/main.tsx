import * as ReactDOM from 'react-dom/client';
import { App as AppAnt } from 'antd';
import AppRoutes from '@utils/Routes';
import '@assets/styles/styles.scss';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@utils/queryClient';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <AppAnt>
    <QueryClientProvider client={queryClient}>
      <AppRoutes />
    </QueryClientProvider>
  </AppAnt>
);
