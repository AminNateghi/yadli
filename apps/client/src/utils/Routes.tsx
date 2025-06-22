import React, { lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { suspenseUtils } from './suspenseUtils';
import appRoute from './app-router';
import AuthLayout from '../layouts/auth-layout/AuthLayout';
import MainLayout from '../layouts/main-layout/MainLayout';
import DashboardPage from '@pages/dashboard/DashboardPage';
import VehiclePage from '@pages/vehicle/VehiclePage';
import TimeLinePage from '@pages/timeline/TimeLinePage';

const AppRoutes: React.FC = () => {
  const LoginPage = lazy(() => import('../pages/auth/LoginPage'));

  return (
    <BrowserRouter>
      <Routes>
        <Route>
          <Route
            index
            path='*'
            element={<Navigate to={appRoute.login} />}
          />
        </Route>

        <Route
          path={appRoute.sectionOther}
          element={<AuthLayout />}
        >
          <Route
            index
            path={appRoute.notFound}
            // element={suspenseUtils(<NotFoundPage />)}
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
          path={appRoute.sectionApp}
          element={<MainLayout />}
        >
          <Route
            index
            path={appRoute.dashboard}
            element={suspenseUtils(<DashboardPage />)}
          />
          <Route
            path={appRoute.vehicle}
            element={suspenseUtils(<VehiclePage />)}
          />
          <Route
            path={appRoute.timeline}
            element={suspenseUtils(<TimeLinePage />)}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
