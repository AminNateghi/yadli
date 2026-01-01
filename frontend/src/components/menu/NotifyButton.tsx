import { Badge, Button } from 'antd';
import { BellIcon } from '@assets/icons/BellIcon';
import { appRoute } from '@utils/appRouter';
import { useNavigateFunction } from '@utils/navigation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';

const NotifyButton: React.FC = () => {
  const navigate = useNavigateFunction();
  const { shouldNotify } = useHeaderBarContext();

  const handleReminder = () => {
    navigate(appRoute.page.notifications);
  };

  return (
    <Badge dot={shouldNotify}>
      <Button
        icon={<BellIcon />}
        variant='link'
        type='link'
        onClick={handleReminder}
      />
    </Badge>
  );
};

export default NotifyButton;
