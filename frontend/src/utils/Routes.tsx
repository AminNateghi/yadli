import React, { lazy, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { suspenseUtils } from './suspenseUtils';
import { queryClient } from './queryClient';
import { setNavigateFunction } from './navigation';
import { AuthLayout } from '../layouts/auth-layout/AuthLayout';
import { MainLayout } from '../layouts/main-layout/MainLayout';
import { appRoute } from './appRouter';
import DashboardPage from '@pages/dashboard/DashboardPage';
import OperationPage from '@pages/operation/OperationPage';
import TimeLinePage from '@pages/timeline/TimeLinePage';
import Vehicles from '@pages/vehicles/Vehicles';
import VehicleUpdate from '@pages/vehicles/VehicleUpdate';
import VehicleCreate from '@pages/vehicles/VehicleCreate';
import { FuelUpdate } from '@pages/vehicles/fuel/FuelUpdate';
import { FuelCreate } from '@pages/vehicles/fuel/FuelCreate';
import EmptyParking from '@pages/vehicles/EmptyParking';

const AppRoutes: React.FC = () => {
  const LoginPage = lazy(() => import('../pages/auth/LoginPage'));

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
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <NavigationSetter />
        <Routes>
          <Route>
            <Route
              index
              path='*'
              element={<Navigate to={appRoute.tab.dashboard} />}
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
              path={appRoute.tab.operation}
              element={suspenseUtils(<OperationPage />)}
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
              path={appRoute.page.emptyParking}
              element={suspenseUtils(<EmptyParking />)}
            />
            <Route
              path={appRoute.page.vehicles}
              element={suspenseUtils(<Vehicles />)}
            />
            <Route
              path={appRoute.page.vehicleCreate}
              element={suspenseUtils(<VehicleCreate />)}
            />
            <Route
              path={appRoute.page.vehicleUpdate}
              element={suspenseUtils(<VehicleUpdate />)}
            />
            <Route
              path={appRoute.page.fuelCreate}
              element={suspenseUtils(<FuelCreate />)}
            />
            <Route
              path={appRoute.page.fuelUpdate}
              element={suspenseUtils(<FuelUpdate />)}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default AppRoutes;
