import { useEffect } from 'react';
import { BellIcon } from '@assets/icons/BellIcon';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Menu } from '@components/menu/Menu';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import EmptyParking from '@pages/vehicles/EmptyParking';

const DashboardPage: React.FC = () => {
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();

  useEffect(() => {
    setTitle('dashboard');
    setLeftButtons(<Menu />);
    setRightButtons(<BellIcon />);
  }, []);

  if (emptyParking) {
    return <EmptyParking />;
  }
  return (
    <>
      <SelectVehicle />
    </>
  );
};

export default DashboardPage;
