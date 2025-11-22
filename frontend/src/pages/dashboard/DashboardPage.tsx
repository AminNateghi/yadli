import { useEffect, useMemo } from 'react';
import { BellIcon } from '@assets/icons/BellIcon';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Menu } from '@components/menu/Menu';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { useReportSummary } from '@services/report/reportQuery';
import { Card, Descriptions, Spin, Space } from 'antd';
import { DescriptionsProps } from 'antd/lib';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { fieldAsDistance, fieldAsLiter, fieldAsMoney } from '@utils/commonUtils';
import EmptyParking from '@pages/vehicles/EmptyParking';

const DashboardPage: React.FC = () => {
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();

  // query
  const { data: dataReport, isFetching } = useReportSummary(true);

  useEffect(() => {
    setTitle(t('dashboardTab.title'));
    setLeftButtons(<Menu />);
    setRightButtons(<BellIcon />);
  }, [setTitle, setLeftButtons, setRightButtons]);

  const itemsCost: DescriptionsProps['items'] = useMemo(
    () => [
      {
        label: t('dashboardTab.totalCost'),
        span: 'filled',
        children: <strong>{fieldAsMoney(dataReport?.cost.totalCost, t)}</strong>,
      },
      {
        label: t('dashboardTab.costByDay'),
        span: 'filled',
        children: fieldAsMoney(dataReport?.cost.byDay, t),
      },
      {
        label: t('dashboardTab.costByKm'),
        span: 'filled',
        children: fieldAsMoney(dataReport?.cost.byKm, t),
      },
    ],
    [t, dataReport]
  );

  const itemsDistance: DescriptionsProps['items'] = useMemo(
    () => [
      {
        label: t('dashboardTab.totalDistance'),
        span: 'filled',
        children: <strong>{fieldAsDistance(dataReport?.distance.total, t)}</strong>,
      },
      {
        label: t('dashboardTab.distanceDailyAverage'),
        span: 'filled',
        children: fieldAsDistance(dataReport?.distance.dailyAverageKm, t),
      },
    ],
    [t, dataReport]
  );

  const itemsRefueling: DescriptionsProps['items'] = useMemo(
    () => [
      {
        label: t('dashboardTab.totalCost'),
        span: 'filled',
        children: <strong>{fieldAsMoney(dataReport?.refueling.totalCost, t)}</strong>,
      },
      {
        label: t('dashboardTab.refuelingTotalVolumes'),
        span: 'filled',
        children: fieldAsLiter(dataReport?.refueling.totalVolume, t),
      },
      {
        label: t('dashboardTab.refuelingFillUps'),
        span: 'filled',
        children: dataReport?.refueling.fillUps,
      },
      {
        label: t('dashboardTab.refuelingGeneralAverage'),
        span: 'filled',
        children: fieldAsLiter(dataReport?.refueling.generalAverage, t),
      },
      {
        label: t('dashboardTab.refuelingDistanceBetweenFillUps'),
        span: 'filled',
        children: fieldAsLiter(dataReport?.refueling.distanceBetweenFillUps, t),
      },
    ],
    [t, dataReport]
  );

  // const itemsProfitOrLoss: DescriptionsProps['items'] = useMemo(
  //   () => [
  //     {
  //       label: 'buy',
  //       span: 'filled',
  //       children: <strong>{fieldAsMoney(dataReport?.expense.buy.totalAmount, t)}</strong>,
  //     },
  //     {
  //       label: 'all expense',
  //       span: 'filled',
  //       children: fieldAsLiter(dataReport?.expense.totalCost, t),
  //     },
  //     {
  //       label: 'sell',
  //       span: 'filled',
  //       children: dataReport?.expense.sell.totalAmount,
  //     },
  //     {
  //       label: 'profit / loss',
  //       span: 'filled',
  //       children: (
  //         <strong>{fieldAsMoney(dataReport?.expense.totalCost! + dataReport?.expense.buy.totalAmount!, t)}</strong>
  //       ),
  //     },
  //   ],
  //   [t, dataReport]
  // );

  // --- Render Logic ---

  if (emptyParking) {
    return <EmptyParking />;
  }

  return (
    <>
      <SelectVehicle />

      <Spin
        size='large'
        spinning={isFetching}
        style={{ display: 'block', margin: '20px auto' }}
      >
        <Space
          direction='vertical'
          size='middle'
          style={{ display: 'flex', padding: '16px 0' }}
        >
          {/* Cost Summary Card */}
          <Card
            size='small'
            title={t('dashboardTab.cost')}
          >
            <Descriptions items={itemsCost} />
          </Card>

          {/* Distance Summary Card */}
          <Card
            size='small'
            title={t('dashboardTab.distance')}
          >
            <Descriptions items={itemsDistance} />
          </Card>

          {/* Refueling Summary Card */}
          <Card
            size='small'
            title={t('dashboardTab.refueling')}
          >
            <Descriptions items={itemsRefueling} />
          </Card>

          {/* Profit and loss */}
          {/* <Card
            size='small'
            title={t('dashboardTab.refueling')}
          >
            <Descriptions items={itemsProfitOrLoss} />
          </Card> */}
        </Space>
      </Spin>
    </>
  );
};

export default DashboardPage;
