const sectionAuth = '/auth';
const sectionApp = '/app';
const sectionOther = '/other';

interface AppRoute {
  sectionAuth: string;
  sectionOther: string;
  sectionApp: string;

  dashboard: string;
  vehicle: string;
  timeline: string;
  notFound: string;
  login: string;
}

const appRoute: AppRoute = {
  sectionAuth: sectionAuth,
  sectionOther: sectionOther,
  sectionApp: sectionApp,

  dashboard: sectionApp + '/dashboard',
  vehicle: sectionApp + '/vehicle',
  timeline: sectionApp + '/timeline',
  notFound: sectionOther + '/not-found',
  login: sectionAuth + '/login',
};

export default appRoute;
