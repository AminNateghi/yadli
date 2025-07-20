import { NavigateFunction } from 'react-router';

let navigateFunction: NavigateFunction;

export const setNavigateFunction = (navigate: NavigateFunction) => {
  navigateFunction = navigate;
};

export const getNavigateFunction = () => {
  return navigateFunction;
};
