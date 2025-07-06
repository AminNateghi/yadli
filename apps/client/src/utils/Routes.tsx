import React, { lazy, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router';
import { suspenseUtils } from './suspenseUtils';
import appRoute from './app-router';
import AuthLayout from '../layouts/auth-layout/AuthLayout';
import MainLayout from '../layouts/main-layout/MainLayout';
import DashboardPage from '@pages/dashboard/DashboardPage';
import VehiclePage from '@pages/vehicle/VehiclePage';
import TimeLinePage from '@pages/timeline/TimeLinePage';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { ConfigProvider } from 'antd-mobile';
import enUS from 'antd-mobile/es/locales/en-US';
import faIR from 'antd-mobile/es/locales/fa-IR';
import { setNavigateFunction } from './navigation';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './queryClient';
import Vehicles from '@pages/vehicles/Vehicles';
import VehicleForm from '@pages/vehicles/VehicleForm';

const AppRoutes: React.FC = () => {
  const { language } = useTranslation();
  const LoginPage = lazy(() => import('../pages/auth/LoginPage'));

  const NavigationSetter: React.FC = () => {
    const navigate = useNavigate();

    useEffect(() => {
      setNavigateFunction(navigate);
    }, [navigate]);

    return null;
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider locale={language == 'en' ? enUS : faIR}>
        <BrowserRouter>
          <NavigationSetter />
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
              path={appRoute.sectionTab}
              element={<MainLayout />}
            >
              <Route
                index
                path={appRoute.tab.dashboard}
                element={suspenseUtils(<DashboardPage />)}
              />
              <Route
                path={appRoute.tab.vehicle}
                element={suspenseUtils(<VehiclePage />)}
              />
              <Route
                path={appRoute.tab.timeline}
                element={suspenseUtils(<TimeLinePage />)}
              />
            </Route>

            <Route
              path={appRoute.sectionPage}
              element={<MainLayout />}
            >
              <Route
                path={appRoute.page.vehicles}
                element={suspenseUtils(<Vehicles />)}
              />
              <Route
                path={appRoute.page.vehicleCreate}
                element={suspenseUtils(<VehicleForm />)}
              />
              <Route
                path={appRoute.page.vehicleUpdate}
                element={suspenseUtils(<VehicleForm />)}
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </ConfigProvider>
    </QueryClientProvider>
  );
};

export default AppRoutes;
