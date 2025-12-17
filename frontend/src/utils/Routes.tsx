import React, { lazy, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router';
import { suspenseUtils } from './suspenseUtils';
import { setNavigateFunction } from './navigation';
import { AuthLayout } from '../layouts/auth-layout/AuthLayout';
import { MainLayout } from '../layouts/main-layout/MainLayout';
import { appRoute } from './appRouter';
import ReportPage from '@pages/report/ReportPage';
import OperationPage from '@pages/operation/OperationPage';
import TimeLinePage from '@pages/timeline/TimeLinePage';
import Vehicles from '@pages/vehicles/Vehicles';
import VehicleUpdate from '@pages/vehicles/vehicle/VehicleUpdate';
import VehicleCreate from '@pages/vehicles/vehicle/VehicleCreate';
import FuelUpdate from '@pages/vehicles/fuel/FuelUpdate';
import FuelCreate from '@pages/vehicles/fuel/FuelCreate';
import ExpenseCreate from '@pages/vehicles/expense/ExpenseCreate';
import ExpenseUpdate from '@pages/vehicles/expense/ExpenseUpdate';
import ExpenseBuy from '@pages/vehicles/expense/ExpenseBuy';
import ServiceCreate from '@pages/vehicles/vehicle-service/ServiceCreate';
import ServiceUpdate from '@pages/vehicles/vehicle-service/ServiceUpdate';
import ReminderPage from '@pages/reminder/ReminderPage';
import ReminderCreate from '@pages/reminder/ReminderCreate';
import ReminderUpdate from '@pages/reminder/ReminderUpdate';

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
            element={suspenseUtils(<ReportPage />)}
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
            path={appRoute.page.expenseBuy}
            element={suspenseUtils(<ExpenseBuy />)}
          />
          <Route
            path={appRoute.page.fuelCreate}
            element={suspenseUtils(<FuelCreate />)}
          />
          <Route
            path={appRoute.page.fuelUpdate}
            element={suspenseUtils(<FuelUpdate />)}
          />
          <Route
            path={appRoute.page.expenseCreate}
            element={suspenseUtils(<ExpenseCreate />)}
          />
          <Route
            path={appRoute.page.expenseUpdate}
            element={suspenseUtils(<ExpenseUpdate />)}
          />
          <Route
            path={appRoute.page.serviceCreate}
            element={suspenseUtils(<ServiceCreate />)}
          />
          <Route
            path={appRoute.page.serviceUpdate}
            element={suspenseUtils(<ServiceUpdate />)}
          />
          <Route
            path={appRoute.page.reminders}
            element={suspenseUtils(<ReminderPage />)}
          />
          <Route
            path={appRoute.page.reminderCreate}
            element={suspenseUtils(<ReminderCreate />)}
          />
          <Route
            path={appRoute.page.reminderUpdate}
            element={suspenseUtils(<ReminderUpdate />)}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
