import { useEffect } from 'react';
import { Button, List, Spin,  } from 'antd';
import { Menu } from '@components/menu/Menu';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useVehicles } from '@services/vehicle/vehicleQuery';
import { AddIcon } from '@assets/icons/AddIcon';
import { useNavigate } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import appRoute from '@utils/app-router';

const Vehicles: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();

  // queries
  const { data, isFetching } = useVehicles();

  useEffect(() => {
    setTitle(t('vehicles.title'));
    setLeftButtons(<Menu />);
    setRightButtons(
      <Button

        onClick={() => handleNewVehicle()}
      >
        <AddIcon />
      </Button>
    );
  }, []);

  // methods
  const handleNewVehicle = () => {
    navigate(appRoute.page.vehicleCreate);
  };

  const handleClick = (id: string) => {
    navigate(appRoute.page.vehicleUpdate.replace(':id', id));
  };

  if (isFetching) return <Spin />;

  return (
    <List

      header={t('vehicles.listTitle')}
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
