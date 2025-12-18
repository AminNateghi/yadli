import { useEffect } from 'react';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Menu } from '@components/menu/Menu';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { Button, Card, Space } from 'antd';
import { useNavigateFunction } from '@utils/navigation';
import { appRoute } from '@utils/appRouter';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import EmptyParking from '@pages/vehicles/EmptyParking';

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/fa';
import LastFuel from './components/LastFuel';
import LastExpense from './components/LastExpense';
import LastService from './components/LastService';
import NotifyButton from '@components/menu/NotifyButton';
dayjs.extend(relativeTime);

const OperationPage: React.FC = () => {
  const navigate = useNavigateFunction();

  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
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
  }, []);

  if (emptyParking) {
    return <EmptyParking />;
  }

  return (
    <>
      <SelectVehicle />

      <Space
        size={5}
        direction='vertical'
        style={{ width: '100%' }}
      >
        <Card
          title={t('operationTab.fuelTitle')}
          size='small'
        >
          <Space
            direction='vertical'
            style={{ width: '100%' }}
          >
            <LastFuel />

            <Button
              block
              type='primary'
              onClick={handleNewFuel}
            >
              {t('operationTab.fuelAddButton')}
            </Button>
          </Space>
        </Card>

        <Card
          title={t('operationTab.expenseTitle')}
          size='small'
        >
          <Space
            direction='vertical'
            style={{ width: '100%' }}
          >
            <LastExpense />

            <Button
              block
              type='primary'
              onClick={handleNewExpense}
            >
              {t('operationTab.expenseAddButton')}
            </Button>
          </Space>
        </Card>

        <Card
          title={t('operationTab.serviceTitle')}
          size='small'
        >
          <Space
            direction='vertical'
            style={{ width: '100%' }}
          >
            <LastService />

            <Button
              block
              type='primary'
              onClick={handleNewService}
            >
              {t('operationTab.serviceAddButton')}
            </Button>
          </Space>
        </Card>
      </Space>
    </>
  );
};

export default OperationPage;
