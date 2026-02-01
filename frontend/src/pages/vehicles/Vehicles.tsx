import { useEffect, useState } from 'react';
import { Button, Col, Collapse, CollapseProps, Divider, Flex, Row, Space, Spin, Tag, Typography } from 'antd';
import { useNavigate } from 'react-router';
import { Menu } from '@components/menu/Menu';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useVehicleDefaultUpdate, useVehicles } from '@services/vehicleQuery';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { appRoute } from '@utils/appRouter';
import { fieldAsLiter } from '@utils/commonUtils';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import EmptyParking from './EmptyParking';

const { Text } = Typography;

const Vehicles: React.FC = () => {
  const navigate = useNavigate();
  const [animationRef] = useAutoAnimate();
  const { t, tString } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { setDefaultVehicle } = useVehicleContext();
  const [dataSource, setDataSource] = useState<CollapseProps['items']>([]);

  // queries
  const { data, isLoading } = useVehicles();
  const { mutateAsync: saveDefault, isPending } = useVehicleDefaultUpdate();

  useEffect(() => {
    setTitle(t('vehicles.title'));
    setLeftButtons(<Menu />);
    setRightButtons(
      <Button
        variant='outlined'
        onClick={() => handleCreate()}
      >
        {t('message.add')}
      </Button>
    );
  }, []);

  useEffect(() => {
    if (data) {
      let items: CollapseProps['items'] = [];
      data?.vehicles?.map(vehicle => {
        items.push({
          key: vehicle.id,
          label: (
            <Flex
              justify='space-between'
              align='center'
            >
              <span>{vehicle.name}</span>
              <span>{vehicle.disabled ? <Tag color='default'>{t('message.disabled')}</Tag> : ''}</span>
              {data.defaultVehicle.id == vehicle.id && <Tag color='green'>{t('message.default')}</Tag>}
            </Flex>
          ),
          children: (
            <Row style={{ width: '100%' }}>
              <Col flex={1}>
                <Space orientation='horizontal'>
                  <Text>{fieldAsLiter(vehicle.tankCapacity!, t)}</Text>
                  <Divider orientation='vertical' />
                  <Text>{tString('fuelType.' + vehicle.fuelType?.toLocaleLowerCase())}</Text>
                </Space>
              </Col>
              <Col>
                <Space>
                  {data.defaultVehicle.id != vehicle.id && !vehicle.disabled && (
                    <Button
                      size='small'
                      loading={isPending}
                      onClick={() => handleDefault(vehicle.id)}
                    >
                      {t('message.default')}
                    </Button>
                  )}
                  <Button
                    size='small'
                    onClick={() => handleUpdate(vehicle.id)}
                  >
                    {t('message.edit')}
                  </Button>
                </Space>
              </Col>
            </Row>
          ),
        });
      });
      setDataSource(items);
    }
  }, [data]);

  // methods
  const handleCreate = () => {
    navigate(appRoute.page.vehicleCreate);
  };

  const handleUpdate = (id: string) => {
    navigate(appRoute.page.vehicleUpdate.replace(':id', id));
  };

  const handleDefault = async (id: string) => {
    const item = data?.vehicles?.find(m => m.id === id);

    if (item) {
      setDefaultVehicle(item);
      await saveDefault({ id: item.id });
    }
  };

  if (data?.vehicles?.length == 0) {
    return <EmptyParking />;
  }

  return (
    <>
      <Spin spinning={isLoading}>
        <Collapse
          ref={animationRef}
          items={dataSource}
          expandIconPlacement='end'
        />
      </Spin>
    </>
  );
};

export default Vehicles;
