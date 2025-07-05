import { useEffect } from 'react';
import { Button, List, SpinLoading } from 'antd-mobile';
import { Menu } from '@components/menu/Menu';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useVehicles } from '@services/vehicle/vehicleQuery';
import { AddIcon } from '@assets/icons/AddIcon';
import { useNavigate } from 'react-router';
import appRoute from '@utils/app-router';

const Vehicles: React.FC = () => {
  const navigate = useNavigate();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();

  // queries
  const { data, isFetching } = useVehicles();

  useEffect(() => {
    setTitle('ماشین ها');
    setLeftButtons(<Menu />);
    setRightButtons(
      <Button
        fill='none'
        onClick={() => handleNewVehicle()}
      >
        <AddIcon />
      </Button>
    );
  }, []);

  // methods
  const handleNewVehicle = () => {
    navigate(appRoute.page.vehicleNew);
  };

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
          key={vehicle.id}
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
