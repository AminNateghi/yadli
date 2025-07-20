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
    dashboard: string;
    vehicle: string;
    timeline: string;
  };

  page: {
    vehicles: string;
    vehicleCreate: string;
    vehicleUpdate: string;
  };

  notFound: string;
  login: string;
}

const appRoute: AppRoute = {
  sectionAuth: sectionAuth,
  sectionOther: sectionOther,
  sectionTab: sectionTab,
  sectionPage: sectionPage,

  tab: {
    dashboard: sectionTab + '/dashboard',
    vehicle: sectionTab + '/vehicle',
    timeline: sectionTab + '/timeline',
  },

  page: {
    vehicles: sectionPage + '/vehicles',
    vehicleCreate: sectionPage + '/vehicle/form',
    vehicleUpdate: sectionPage + '/vehicle/form/:id',
  },

  notFound: sectionOther + '/not-found',
  login: sectionAuth + '/login',
};

export default appRoute;
