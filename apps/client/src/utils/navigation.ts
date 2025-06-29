import { NavigateFunction } from 'react-router';

let navigateFunction: NavigateFunction | null = null;

export const setNavigateFunction = (navigate: NavigateFunction) => {
  navigateFunction = navigate;
};

export const getNavigateFunction = () => {
  return navigateFunction;
};
