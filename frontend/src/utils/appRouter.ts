const sectionAuth = '/auth';
const sectionTab = '/app';
const sectionOther = '/other';
const sectionPage = '/page';

interface AppRoute {
  sectionAuth: string;
  sectionOther: string;
  sectionTab: string;
  sectionPage: string;

  tab: {
    report: string;
    operation: string;
    timeline: string;
  };

  page: {
    ui: string;
    about: string;
    userProfile: string;
    emptyParking: string;
    vehicles: string;
    vehicleCreate: string;
    vehicleUpdate: string;
    expenseBuy: string;
    fuelCreate: string;
    fuelUpdate: string;
    expenseCreate: string;
    expenseUpdate: string;
    serviceCreate: string;
    serviceUpdate: string;
    reminders: string;
    reminderCreate: string;
    reminderUpdate: string;
    reminderComplete: string;
    notifications: string;
    feedbacks: string;
    feedbackCreate: string;
  };

  notFound: string;
  login: string;
}

export const appRoute: AppRoute = {
  sectionAuth: sectionAuth,
  sectionOther: sectionOther,
  sectionTab: sectionTab,
  sectionPage: sectionPage,

  tab: {
    report: sectionTab + '/report',
    operation: sectionTab + '/operation',
    timeline: sectionTab + '/timeline',
  },

  page: {
    ui: sectionPage + '/ui',
    about: sectionPage + '/about',
    userProfile: sectionPage + '/profile',
    emptyParking: sectionPage + '/empty',
    vehicles: sectionPage + '/vehicles',
    vehicleCreate: sectionPage + '/vehicle/form',
    vehicleUpdate: sectionPage + '/vehicle/form/:id',
    fuelCreate: sectionPage + '/vehicle/fuel',
    fuelUpdate: sectionPage + '/vehicle/fuel/:id',
    expenseCreate: sectionPage + '/vehicle/expense',
    expenseUpdate: sectionPage + '/vehicle/expense/:id',
    expenseBuy: sectionPage + '/vehicle/buy/:id',
    serviceCreate: sectionPage + '/vehicle/service',
    serviceUpdate: sectionPage + '/vehicle/service/:id',
    reminders: sectionPage + '/reminder',
    reminderCreate: sectionPage + '/reminder/form',
    reminderUpdate: sectionPage + '/reminder/form/:id',
    reminderComplete: sectionPage + '/reminder/complete/:id',
    notifications: sectionPage + '/notifications',
    feedbacks: sectionPage + '/feedback',
    feedbackCreate: sectionPage + '/feedback/form',
  },

  notFound: sectionOther + '/not-found',
  login: sectionAuth + '/login',
};
