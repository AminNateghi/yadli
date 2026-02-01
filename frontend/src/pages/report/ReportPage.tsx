import { useEffect, useMemo } from 'react';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Menu } from '@components/menu/Menu';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { useReportSummary } from '@services/reportQuery';
import { Card, Descriptions, Spin, Space, Typography, Flex, Progress, Tag, ProgressProps } from 'antd';
import { DescriptionsProps } from 'antd/lib';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { fieldAsDistance, fieldAsLiter, fieldAsMoney } from '@utils/commonUtils';
import { toJalaliAsLongString } from '@components/persian-datepicker/components/jalaliUtils';
import { DATE_FORMAT } from '@utils/_constant';
import { CarStatusCard } from './components/CalculateVehicleStatus';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { useReminders } from '@services/reminderQuery';
import EmptyParking from '@pages/vehicles/EmptyParking';
import NotifyButton from '@components/menu/NotifyButton';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/fa';
dayjs.extend(relativeTime);
import { useAutoAnimate } from '@formkit/auto-animate/react';

const conicColors: ProgressProps['strokeColor'] = {
  '0%': '#87d068',
  '75%': '#ffe58f',
  '100%': '#e04031ff',
};

const ReportPage: React.FC = () => {
  const { t, language } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const { emptyParking } = useVehicleContext();
  const [animationRef] = useAutoAnimate();

  // query
  const { data: dataReport, isLoading } = useReportSummary(true);
  const { data: dataReminders, isLoading: isLoadingReminder } = useReminders(true);

  useEffect(() => {
    setTitle(t('reportTab.title'));
    setLeftButtons(<Menu />);
    setRightButtons(<NotifyButton />);
    setNavigationVisible(true);
  }, [setTitle, setLeftButtons, setRightButtons]);

  const itemsCost: DescriptionsProps['items'] = useMemo(
    () => [
      {
        label: t('reportTab.totalCost'),
        span: 'filled',
        children: <strong>{fieldAsMoney(dataReport?.cost.totalCost, t)}</strong>,
      },
      {
        label: t('reportTab.totalServiceCost'),
        span: 'filled',
        children: fieldAsMoney(dataReport?.service.totalCost, t),
      },
      {
        label: t('reportTab.totalExpenseCost'),
        span: 'filled',
        children: fieldAsMoney(dataReport?.expense.totalCost, t),
      },
      {
        label: t('reportTab.costByDay'),
        span: 'filled',
        children: fieldAsMoney(dataReport?.cost.byDay, t),
      },
      {
        label: t('reportTab.costByKm'),
        span: 'filled',
        children: fieldAsMoney(dataReport?.cost.byKm, t),
      },
    ],
    [t, dataReport]
  );

  const itemsDistance: DescriptionsProps['items'] = useMemo(
    () => [
      {
        label: t('reportTab.totalDistance'),
        span: 'filled',
        children: <strong>{fieldAsDistance(dataReport?.distance.total, t)}</strong>,
      },
      {
        label: t('reportTab.distanceDailyAverage'),
        span: 'filled',
        children: fieldAsDistance(dataReport?.distance.dailyAverageKm, t),
      },
    ],
    [t, dataReport]
  );

  const itemsRefueling: DescriptionsProps['items'] = useMemo(
    () => [
      {
        label: t('reportTab.totalCost'),
        span: 'filled',
        children: <strong>{fieldAsMoney(dataReport?.refueling.totalCost, t)}</strong>,
      },
      {
        label: t('reportTab.refuelingTotalVolumes'),
        span: 'filled',
        children: fieldAsLiter(dataReport?.refueling.totalVolume, t),
      },
      {
        label: t('reportTab.refuelingFillUps'),
        span: 'filled',
        children: dataReport?.refueling.fillUps,
      },
      {
        label: t('reportTab.refuelingGeneralAverage'),
        span: 'filled',
        children: fieldAsLiter(dataReport?.refueling.generalAverage, t),
      },
      {
        label: t('reportTab.refuelingDistanceBetweenFillUps'),
        span: 'filled',
        children: fieldAsLiter(dataReport?.refueling.distanceBetweenFillUps, t),
      },
    ],
    [t, dataReport]
  );

  const itemsVehicleInfo: DescriptionsProps['items'] = useMemo(
    () => [
      {
        label: t('reportTab.buyDate'),
        span: 'filled',
        children:
          language == 'en'
            ? dayjs(dataReport?.expense.buy.date).format(DATE_FORMAT) +
              ' (' +
              dayjs(dataReport?.expense.buy.date).fromNow() +
              ')'
            : toJalaliAsLongString(dataReport?.expense.buy.date!) +
              ' (' +
              dayjs(dataReport?.expense.buy.date).locale('fa').fromNow() +
              ')',
      },
      {
        label: t('reportTab.buyPrice'),
        span: 'filled',
        children: fieldAsMoney(dataReport?.expense?.buy?.totalAmount!, t),
      },
      {
        label: t('reportTab.totalExpenseCost'),
        span: 'filled',
        children: fieldAsMoney(dataReport?.cost.totalCost!, t),
      },
      {
        label: t('reportTab.expenseStatus'),
        span: 'filled',
        children: <CarStatusCard data={dataReport!} />,
      },
    ],
    [t, dataReport]
  );
  // --- Render Logic ---

  if (emptyParking) {
    return <EmptyParking />;
  }

  return (
    <>
      <div ref={animationRef}>
        <SelectVehicle />

        <Spin
          size='large'
          spinning={isLoading}
          style={{ display: 'block', margin: '20px auto' }}
        >
          <Space
            orientation='vertical'
            size='middle'
            style={{ display: 'flex', padding: '16px 0' }}
          >
            <Card
              size='small'
              style={{ textAlign: 'center' }}
            >
              <Typography.Text strong>
                {language == 'en'
                  ? t('reportTab.reportFromTo')
                      .replace('{0}', dataReport?.fromDate || '')
                      .replace('{1}', dataReport?.toDate || '')
                  : t('reportTab.reportFromTo')
                      .replace('{0}', toJalaliAsLongString(dataReport?.fromDate!) || '')
                      .replace('{1}', toJalaliAsLongString(dataReport?.toDate!) || '')}
              </Typography.Text>
            </Card>

            {/* Cost Summary Card */}
            <Card
              size='small'
              title={t('reportTab.cost')}
            >
              <Descriptions items={itemsCost} />
            </Card>

            {/* Distance Summary Card */}
            <Card
              size='small'
              title={t('reportTab.distance')}
            >
              <Descriptions items={itemsDistance} />
            </Card>

            {/* Refueling Summary Card */}
            <Card
              size='small'
              title={t('reportTab.refueling')}
            >
              <Descriptions items={itemsRefueling} />
            </Card>

            {/* Vehicle Info */}
            <Card
              size='small'
              title={t('reportTab.vehicleStatus')}
            >
              <Descriptions items={itemsVehicleInfo} />
            </Card>
          </Space>
        </Spin>

        <Spin spinning={isLoadingReminder}>
          <Card
            size='small'
            title={t('reminderForm.titleList')}
          >
            <Flex
              gap={10}
              wrap
              justify='space-around'
            >
              {dataReminders?.data?.map(reminder => (
                <Space
                  key={reminder.id}
                  orientation='vertical'
                  align='center'
                  size={0}
                >
                  <Progress
                    type='dashboard'
                    size={95}
                    percent={reminder.status.kmProgress}
                    strokeColor={conicColors}
                  />
                  <Tag>{reminder.title}</Tag>
                </Space>
              ))}
            </Flex>
          </Card>
        </Spin>
      </div>
    </>
  );
};

export default ReportPage;
