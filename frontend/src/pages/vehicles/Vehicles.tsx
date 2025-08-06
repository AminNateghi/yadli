import { useEffect } from 'react';
import { Avatar, Button, Card, List, Space } from 'antd';
import { useNavigate } from 'react-router';
import { Menu } from '@components/menu/Menu';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useVehicles } from '@services/vehicle/vehicleQuery';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { appRoute } from '@utils/appRouter';
import { ArrowIcon } from '@assets/icons/ArrowIcon';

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
        variant='outlined'
        onClick={() => handleNewVehicle()}
      >
        {t('message.add')}
      </Button>
    );
  }, []);

  useEffect(() => {
    if (data?.vehicles?.length == 0) {
      navigate(appRoute.page.emptyParking);
    }
  }, [data, navigate]);

  // methods
  const handleNewVehicle = () => {
    navigate(appRoute.page.vehicleCreate);
  };

  const handleClick = (id: string) => {
    navigate(appRoute.page.vehicleUpdate.replace(':id', id));
  };

  return (
    <Card
      title={t('vehicles.listTitle')}
      size='small'
    >
      <List
        itemLayout='horizontal'
        dataSource={data?.vehicles}
        loading={isFetching}
        renderItem={vehicle => (
          <List.Item
            key={vehicle.id}
            extra={
              <Space size={2}>
                <small>{t('vehicles.edit')}</small>
                <ArrowIcon rotate={-90} />
              </Space>
            }
            onClick={() => handleClick(vehicle.id)}
          >
            <List.Item.Meta
              avatar={<Avatar shape='square'>{vehicle.name.substring(0, 1)}</Avatar>}
              title={vehicle.name}
              description={vehicle.disabled ? t('vehicles.disabled') : vehicle.brandName}
            />
          </List.Item>
        )}
      />
    </Card>
  );
};

export default Vehicles;
