import { Badge, Button } from 'antd';
import { appRoute } from '@utils/appRouter';
import { useNavigateFunction } from '@utils/navigation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { ChatIcon } from '@assets/icons/ChatIcon';

const NotifyButton: React.FC = () => {
  const navigate = useNavigateFunction();
  const { shouldNotify } = useHeaderBarContext();

  const handleReminder = () => {
    navigate(appRoute.page.notifications);
  };

  return (
    <Badge dot={shouldNotify}>
      <Button
        icon={<ChatIcon />}
        variant='link'
        type='link'
        onClick={handleReminder}
      />
    </Badge>
  );
};

export default NotifyButton;
