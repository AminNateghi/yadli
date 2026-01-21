const sectionAuth = '/auth';
const sectionPage = '/page';

interface AppRoute {
  sectionAuth: string;
  sectionPage: string;

  page: {
    dashboard: string;
    users: string;
    feedbacks: string;
  };

  login: string;
}

export const appRoute: AppRoute = {
  sectionAuth: sectionAuth,
  sectionPage: sectionPage,

  page: {
    dashboard: sectionPage + '/dashboard',
    users: sectionPage + '/users',
    feedbacks: sectionPage + '/feedbacks',
  },

  login: sectionAuth + '/login',
};
