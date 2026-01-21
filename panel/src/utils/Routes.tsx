import React, { lazy, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router';
import { suspenseUtils } from './suspenseUtils';
import { setNavigateFunction } from './navigationUtils';
import { appRoute } from './appRouter';
import { AuthLayout } from '../layouts/AuthLayout';
import { MainLayout } from '../layouts/MainLayout';
import PanelUsersPage from '@pages/PanelUsersPage';
import PanelFeedbackPage from '@pages/PanelFeedbackPage';

const LoginPage = lazy(() => import('@pages/auth/LoginPage'));
const DashboardPage = lazy(() => import('@pages/DashboardPage'));

const AppRoutes: React.FC = () => {
  // use navigate to all app
  const NavigationSetter: React.FC = () => {
    const navigate = useNavigate();

    useEffect(() => {
      setNavigateFunction(navigate);
    }, [navigate]);

    return null;
  };

  // #region Loading spinner
  const [isLoading, setLoading] = useState(true);

  function firstRequest() {
    return new Promise(resolve => setTimeout(() => resolve(true), 100));
  }

  useEffect(() => {
    firstRequest()
      .then(() => {
        const loaderElement = document.querySelector('.loader-container');
        if (loaderElement) {
          loaderElement.remove();
          setLoading(!isLoading);
        }
      })
      .catch(error => {
        console.error(error);
      });
  });

  if (isLoading) {
    return null;
  }
  // #endregion

  return (
    <BrowserRouter>
      <NavigationSetter />
      <Routes>
        <Route>
          <Route
            index
            path='*'
            element={<Navigate to={appRoute.page.dashboard} />}
          />
        </Route>

        <Route
          path={appRoute.sectionAuth}
          element={<AuthLayout />}
        >
          <Route
            index
            path={appRoute.login}
            element={suspenseUtils(<LoginPage />)}
          />
        </Route>

        <Route
          path={appRoute.sectionPage}
          element={<MainLayout />}
        >
          <Route
            index
            path={appRoute.page.dashboard}
            element={suspenseUtils(<DashboardPage />)}
          />
          <Route
            path={appRoute.page.users}
            element={suspenseUtils(<PanelUsersPage />)}
          />
          <Route
            path={appRoute.page.feedbacks}
            element={suspenseUtils(<PanelFeedbackPage />)}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
