import React, { lazy, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router';
import { suspenseUtils } from './suspenseUtils';
import { setNavigateFunction } from './navigationUtils';
import { AuthLayout } from '../layouts/auth-layout/AuthLayout';
import { MainLayout } from '../layouts/main-layout/MainLayout';
import { appRoute } from './appRouter';

const UiPage = lazy(() => import('@pages/ui/UiPage'));
const AboutPage = lazy(() => import('@pages/about/AboutPage'));
const FeedbackCreate = lazy(() => import('@pages/feedback/FeedbackCreate'));
const FeedbackPage = lazy(() => import('@pages/feedback/FeedbackPage'));
const LoginPage = lazy(() => import('../pages/auth/LoginPage'));
const ReportPage = lazy(() => import('@pages/report/ReportPage'));
const OperationPage = lazy(() => import('@pages/operation/OperationPage'));
const TimeLinePage = lazy(() => import('@pages/timeline/TimeLinePage'));
const Vehicles = lazy(() => import('@pages/vehicles/Vehicles'));
const VehicleUpdate = lazy(() => import('@pages/vehicles/vehicle/VehicleUpdate'));
const VehicleCreate = lazy(() => import('@pages/vehicles/vehicle/VehicleCreate'));
const FuelUpdate = lazy(() => import('@pages/vehicles/fuel/FuelUpdate'));
const FuelCreate = lazy(() => import('@pages/vehicles/fuel/FuelCreate'));
const ExpenseCreate = lazy(() => import('@pages/vehicles/expense/ExpenseCreate'));
const ExpenseUpdate = lazy(() => import('@pages/vehicles/expense/ExpenseUpdate'));
const ExpenseBuy = lazy(() => import('@pages/vehicles/expense/ExpenseBuy'));
const ServiceCreate = lazy(() => import('@pages/vehicles/vehicle-service/ServiceCreate'));
const ServiceUpdate = lazy(() => import('@pages/vehicles/vehicle-service/ServiceUpdate'));
const ReminderPage = lazy(() => import('@pages/reminder/ReminderPage'));
const ReminderCreate = lazy(() => import('@pages/reminder/ReminderCreate'));
const ReminderUpdate = lazy(() => import('@pages/reminder/ReminderUpdate'));
const NotificationPage = lazy(() => import('@pages/notification/NotificationPage'));
const ProfilePage = lazy(() => import('@pages/profile/ProfilePage'));
const ReminderComplete = lazy(() => import('@pages/reminder/ReminderComplete'));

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
            element={<Navigate to={appRoute.tab.report} />}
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
            path={appRoute.tab.report}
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
            path={appRoute.page.ui}
            element={suspenseUtils(<UiPage />)}
          />
          <Route
            path={appRoute.page.about}
            element={suspenseUtils(<AboutPage />)}
          />
          <Route
            path={appRoute.page.feedbacks}
            element={suspenseUtils(<FeedbackPage />)}
          />
          <Route
            path={appRoute.page.feedbackCreate}
            element={suspenseUtils(<FeedbackCreate />)}
          />

          <Route
            path={appRoute.page.userProfile}
            element={suspenseUtils(<ProfilePage />)}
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
          <Route
            path={appRoute.page.reminderComplete}
            element={suspenseUtils(<ReminderComplete />)}
          />

          <Route
            path={appRoute.page.notifications}
            element={suspenseUtils(<NotificationPage />)}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
