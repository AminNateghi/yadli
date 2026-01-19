import { setNotificationBadge } from './authUtils';

const useBadge = () => {
  const showNotificationBadge = (status: boolean) => {
    setNotificationBadge(status);
  };

  const showReminderBadge = (status: boolean) => {};

  return { showNotificationBadge, showReminderBadge };
};

export default useBadge;
