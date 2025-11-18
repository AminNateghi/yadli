import { useEffect } from 'react';
import { BellIcon } from '@assets/icons/BellIcon';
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
dayjs.extend(relativeTime);

const OperationPage: React.FC = () => {
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();

  const navigate = useNavigateFunction();

  useEffect(() => {
    setTitle(t('operationTab.title'));
    setLeftButtons(<Menu />);
    setRightButtons(<BellIcon />);
  }, []);

  const handleNewFuel = () => {
    navigate(appRoute.page.fuelCreate);
  };

  const handleNewExpense = () => {
    navigate(appRoute.page.expenseCreate);
  };

  if (emptyParking) {
    return <EmptyParking />;
  }

  return (
    <>
      <SelectVehicle />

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
    </>
  );
};

export default OperationPage;
