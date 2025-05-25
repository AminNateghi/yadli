const sectionAuth = '/auth';
const sectionApp = '/app';
const sectionOther = '/other';

interface AppRoute {
  sectionAuth: string;
  sectionOther: string;
  sectionApp: string;

  home: string;
  notFound: string;
  login: string;
}

const appRoute: AppRoute = {
  sectionAuth: sectionAuth,
  sectionOther: sectionOther,
  sectionApp: sectionApp,

  home: sectionApp + '/home',
  notFound: sectionOther + '/not-found',
  login: sectionAuth + '/login',
};

export default appRoute;
