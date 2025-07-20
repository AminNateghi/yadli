import { useEffect } from 'react';
import { Avatar, Button, List, Spin } from 'antd';
import { Menu } from '@components/menu/Menu';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useVehicles } from '@services/vehicle/vehicleQuery';
import { AddIcon } from '@assets/icons/AddIcon';
import { useNavigate } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import appRoute from '@utils/appRouter';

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
        type='text'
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
      itemLayout='horizontal'
      dataSource={data}
      renderItem={vehicle => (
        <List.Item
          key={vehicle.id}
          extra={<small>{t('vehicles.edit')}</small>}
          onClick={() => handleClick(vehicle.id)}
        >
          <List.Item.Meta
            avatar={<Avatar shape='square'>{vehicle.name.substring(0, 1)}</Avatar>}
            title={vehicle.name}
            description={vehicle.brandName}
          />
        </List.Item>
      )}
    />
  );
};

export default Vehicles;
