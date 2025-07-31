import { useEffect } from 'react';
import { BellIcon } from '@assets/icons/BellIcon';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Menu } from '@components/menu/Menu';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { Button } from 'antd';
import { useNavigateFunction } from '@utils/navigation';
import { appRoute } from '@utils/appRouter';

const OperationPage: React.FC = () => {
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const navigate = useNavigateFunction();

  useEffect(() => {
    setTitle('vehicle');
    setLeftButtons(<Menu />);
    setRightButtons(<BellIcon />);
  }, []);

  const handleNewFuel = () => {
    navigate(appRoute.page.fuelCreate);
  };

  return (
    <>
      <SelectVehicle />
      <Button onClick={handleNewFuel}>Add fuel</Button>
    </>
  );
};

export default OperationPage;
