import { useEffect, useState } from 'react';
import { Button, Col, Collapse, CollapseProps, Divider, Flex, Row, Space, Spin, Typography } from 'antd';
import { useNavigate } from 'react-router';
import { Menu } from '@components/menu/Menu';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useVehicles } from '@services/vehicle/vehicleQuery';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { appRoute } from '@utils/appRouter';
import { fieldAsLiter } from '@utils/commonUtils';
import EmptyParking from './EmptyParking';

const { Text } = Typography;

const Vehicles: React.FC = () => {
  const navigate = useNavigate();
  const { t, tString } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const [dataSource, setDataSource] = useState<CollapseProps['items']>([]);

  // queries
  const { data, isFetching } = useVehicles();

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
              <span>{vehicle.disabled ? t('message.disabled') : ''}</span>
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
                <Button
                  type='text'
                  size='small'
                  onClick={() => handleUpdate(vehicle.id)}
                >
                  {t('message.edit')}
                </Button>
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

  if (data?.vehicles?.length == 0) {
    return <EmptyParking />;
  }

  return (
    <>
      <Spin spinning={isFetching}>
        <Collapse
          items={dataSource}
          expandIconPlacement='end'
        />
      </Spin>
    </>
  );
};

export default Vehicles;
