import { BellIcon } from '@assets/icons/BellIcon';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Menu } from '@components/menu/Menu';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useEffect } from 'react';

const VehiclePage: React.FC = () => {
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();

    useEffect(() => {
      setTitle('vehicle');
      setLeftButtons(<Menu />);
      setRightButtons(<BellIcon />);
    }, []);

  return (
    <>
      <SelectVehicle />
    </>
  );
};

export default VehiclePage;
