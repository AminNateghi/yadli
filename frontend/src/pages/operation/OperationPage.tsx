import { useEffect } from 'react';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Menu } from '@components/menu/Menu';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { Card, Col, Flex, Row, Space } from 'antd';
import { appRoute } from '@utils/appRouter';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { FuelIcon } from '@assets/icons/FuelIcon';
import { MoneyIcon } from '@assets/icons/MoneyIcon';
import { ServiceIcon } from '@assets/icons/ServiceIcon';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { useNavigateFunction } from '@utils/navigationUtils';
import EmptyParking from '@pages/vehicles/EmptyParking';
import relativeTime from 'dayjs/plugin/relativeTime';
import LastFuel from './components/LastFuel';
import LastExpense from './components/LastExpense';
import LastService from './components/LastService';
import NotifyButton from '@components/menu/NotifyButton';
import dayjs from 'dayjs';
import 'dayjs/locale/fa';
dayjs.extend(relativeTime);

const OperationPage: React.FC = () => {
  const navigate = useNavigateFunction();

  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const { emptyParking } = useVehicleContext();

  const handleNewFuel = () => {
    navigate(appRoute.page.fuelCreate);
  };

  const handleNewExpense = () => {
    navigate(appRoute.page.expenseCreate);
  };

  const handleNewService = () => {
    navigate(appRoute.page.serviceCreate);
  };

  useEffect(() => {
    setTitle(t('operationTab.title'));
    setLeftButtons(<Menu />);
    setRightButtons(<NotifyButton />);
    setNavigationVisible(true);
  }, []);

  if (emptyParking) {
    return <EmptyParking />;
  }

  return (
    <>
      <SelectVehicle />

      <Row
        style={{ width: '100%' }}
        gutter={[10, 10]}
      >
        <Col span={12}>
          <Card
            // title={t('operationTab.fuelTitle')}
            size='small'
            onClick={handleNewFuel}
            actions={[t('operationTab.fuelAddButton')]}
          >
            <Flex
              justify='center'
              style={{ marginBottom: 10 }}
            >
              <FuelIcon size={38} />
            </Flex>
            <Space
              orientation='vertical'
              style={{ width: '100%', height: 100 }}
            >
              <LastFuel />
            </Space>
          </Card>
        </Col>

        <Col span={12}>
          <Card
            // title={t('operationTab.expenseTitle')}
            size='small'
            onClick={handleNewExpense}
            actions={[t('operationTab.expenseAddButton')]}
          >
            <Flex
              justify='center'
              style={{ marginBottom: 10 }}
            >
              <MoneyIcon size={38} />
            </Flex>
            <Space
              orientation='vertical'
              style={{ width: '100%', height: 100 }}
            >
              <LastExpense />
            </Space>
          </Card>
        </Col>

        <Col span={12}>
          <Card
            // title={t('operationTab.serviceTitle')}
            size='small'
            onClick={handleNewService}
            actions={[t('operationTab.serviceAddButton')]}
          >
            <Flex
              justify='center'
              style={{ marginBottom: 10 }}
            >
              <ServiceIcon size={38} />
            </Flex>
            <Space
              orientation='vertical'
              style={{ width: '100%', height: 100 }}
            >
              <LastService />
            </Space>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default OperationPage;
