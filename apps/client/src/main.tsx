import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';
import AppRoutes from './utils/Routes';
import { LanguageProvider } from '@components/language-switcher/LanguageProvider';
import '@assets/styles/styles.scss';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <StrictMode>
    <LanguageProvider>
      <AppRoutes />
    </LanguageProvider>
  </StrictMode>
);
