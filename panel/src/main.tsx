import * as ReactDOM from 'react-dom/client';
import { App as AppAnt } from 'antd';
import AppRoutes from '@utils/Routes';
import '@assets/styles/styles.scss';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <AppAnt>
    <AppRoutes />
  </AppAnt>
);
