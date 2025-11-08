import { useEffect } from 'react';
import { BellIcon } from '@assets/icons/BellIcon';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Menu } from '@components/menu/Menu';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { Button, Card, Space, Spin, Typography } from 'antd';
import { useNavigateFunction } from '@utils/navigation';
import { appRoute } from '@utils/appRouter';
import { useVehicleLastExpense, useVehicleLastFuel } from '@services/history/historyQuery';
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
  const { data: dataLastFuel, isFetching: isFetchingFuel } = useVehicleLastFuel(true);
  const { data: dataLastExpense, isFetching: isFetchingExpense } = useVehicleLastExpense(true);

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
          {isFetchingFuel ? (
            <Spin style={{ width: '100%' }} />
          ) : (
            <>
              <Typography.Text type='secondary'>{t('operationTab.fuelPreviousTransaction')} </Typography.Text>
              <Typography.Text>
                {t('operationTab.fuelCaption')
                  .replace(
                    '{1}',
                    dayjs(dataLastFuel?.data?.dateTime)
                      .locale(language == 'en' ? 'en' : 'fa')
                      .toNow(true)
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
        title={t('operationTab.expenseTitle')}
        size='small'
      >
        <Space
          direction='vertical'
          style={{ width: '100%' }}
        >
          {isFetchingExpense ? (
            <Spin style={{ width: '100%' }} />
          ) : (
            <>
              <Typography.Text type='secondary'>{t('operationTab.expensePreviousTransaction')} </Typography.Text>
              <Typography.Text>
                {t('operationTab.expenseCaption')
                  .replace(
                    '{1}',
                    dayjs(dataLastExpense?.data?.dateTime)
                      .locale(language == 'en' ? 'en' : 'fa')
                      .toNow(true)
                  )
                  .replace('{2}', tString(`expenseType.${dataLastExpense?.data?.expenseType?.toLowerCase()}`))
                  .replace('{3}', Number(dataLastExpense?.data?.price).toString().replace(REGEX_SEPARATE_NUMBER, ','))
                  .replace('{4}', t('message.price'))}
              </Typography.Text>
            </>
          )}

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
