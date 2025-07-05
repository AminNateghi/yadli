import { AddIcon } from '@assets/icons/AddIcon';
import { BellIcon } from '@assets/icons/BellIcon';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Menu } from '@components/menu/Menu';
import { useVehicles } from '@services/vehicle/vehicleQuery';
import { List, SpinLoading } from 'antd-mobile';
import { useEffect } from 'react';

const Vehicles: React.FC = () => {
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();

  // queries
  const { data, isFetching } = useVehicles();


    useEffect(() => {
      setTitle('ماشین ها');
      setLeftButtons(<Menu />);
      setRightButtons(<AddIcon />);
    }, []);

  const handleClick = (id: string) => {
    console.log(id);
  };

  if (isFetching) return <SpinLoading />;

  return (
    <List
      mode='card'
      header='خودروهای ثبت شده'
    >
      {data?.map(vehicle => (
        <List.Item
          extra={vehicle.brandName}
          onClick={() => handleClick(vehicle.id)}
        >
          {vehicle.name}
        </List.Item>
      ))}
    </List>
  );
};

export default Vehicles;
