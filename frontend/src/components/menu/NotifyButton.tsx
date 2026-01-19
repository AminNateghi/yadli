import { Badge, Button } from 'antd';
import { appRoute } from '@utils/appRouter';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { BellIcon } from '@assets/icons/BellIcon';
import { useNavigateFunction } from '@utils/navigationUtils';

const NotifyButton: React.FC = () => {
  const navigate = useNavigateFunction();
  const { shouldReminder } = useHeaderBarContext();

  const handleReminder = () => {
    navigate(appRoute.page.reminders);
  };

  return (
    <Badge dot={shouldReminder}>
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
