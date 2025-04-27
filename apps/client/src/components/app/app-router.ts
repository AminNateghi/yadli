const sectionAuth = '/auth';
const sectionOther = '/other';

interface AppRoute {
  sectionAuth: string;
  sectionOther: string;

  notFound: string;
  login: string;
}

const appRoute: AppRoute = {
  sectionAuth: sectionAuth,
  sectionOther: sectionOther,

  notFound: sectionOther + '/not-found',
  login: sectionAuth + '/login',
};

export default appRoute;
