import { Button } from 'antd';
import { BellIcon } from '@assets/icons/BellIcon';
import { appRoute } from '@utils/appRouter';
import { useNavigateFunction } from '@utils/navigation';

const NotifyButton: React.FC = () => {
  const navigate = useNavigateFunction();

  const handleReminder = () => {
    navigate(appRoute.page.notifications);
  };

  return (
    <Button
      icon={<BellIcon />}
      variant='link'
      type='link'
      onClick={handleReminder}
    />
  );
};

export default NotifyButton;
