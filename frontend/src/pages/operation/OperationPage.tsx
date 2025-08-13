import { useEffect } from 'react';
import { BellIcon } from '@assets/icons/BellIcon';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Menu } from '@components/menu/Menu';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { Button, Card, Space, Typography } from 'antd';
import { useNavigateFunction } from '@utils/navigation';
import { appRoute } from '@utils/appRouter';
import { useVehicleLastFuel } from '@services/history/historyQuery';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { REGEX_SEPARATE_NUMBER } from '@utils/_constant';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import EmptyParking from '@pages/vehicles/EmptyParking';

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/fa';
dayjs.extend(relativeTime);

const OperationPage: React.FC = () => {
  const { t, tString, language } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();

  const navigate = useNavigateFunction();

  // query
  const { data: dataLastFuel } = useVehicleLastFuel(true);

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
          {dataLastFuel?.status == 200 && (
            <>
              <Typography.Text type='secondary'>{t('operationTab.previousTransaction')} </Typography.Text>
              <Typography.Text>
                {t('operationTab.fuelCaption')
                  .replace(
                    '{1}',
                    dayjs(dataLastFuel?.data?.dateTime)
                      .locale(language == 'en' ? 'en' : 'fa')
                      .toNow()
                  )
                  .replace('{2}', Number(dataLastFuel?.data?.liters).toString())
                  .replace('{3}', tString(`fuelType.${dataLastFuel?.data?.fuelType?.toLowerCase()}`))
                  .replace('{4}', Number(dataLastFuel?.data?.price).toString().replace(REGEX_SEPARATE_NUMBER, ','))
                  .replace('{5}', t('message.price'))}
              </Typography.Text>
            </>
          )}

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
        title={'expense title'}
        size='small'
      >
        <Space
          direction='vertical'
          style={{ width: '100%' }}
        >

          <Button
            block
            type='primary'
            onClick={handleNewExpense}
          >
            expense
          </Button>
        </Space>
      </Card>
    </>
  );
};

export default OperationPage;
