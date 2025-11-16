import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { BellIcon } from '@assets/icons/BellIcon';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Menu } from '@components/menu/Menu';
import { Divider, Space, Spin, Timeline, TimelineItemProps, Typography } from 'antd';
import { useVehicleHistory } from '@services/history/historyQuery';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { REGEX_SEPARATE_NUMBER } from '@utils/_constant';
import { useNavigateFunction } from '@utils/navigation';
import { appRoute } from '@utils/appRouter';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { History } from '@shared/dist';
import EmptyParking from '@pages/vehicles/EmptyParking';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/fa';
dayjs.extend(relativeTime);

const TimeLinePage: React.FC = () => {
  const navigate = useNavigateFunction();
  const { t, tString, language } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();
  const [timeLine, setTimeLine] = useState<TimelineItemProps[]>([]);

  // query
  const { data: dataSource, isPending } = useVehicleHistory(true);

  useEffect(() => {
    setTitle(t('timelineTab.title'));
    setLeftButtons(<Menu />);
    setRightButtons(<BellIcon />);
  }, []);

  const handleEdit = (history: History) => {
    if (history.historyType == 'Fuel') navigate(appRoute.page.fuelUpdate.replace(':id', history.id));
    if (history.historyType == 'Expense' && history.expense?.type != 'Buy' && history.expense?.type != 'Sell')
      navigate(appRoute.page.expenseUpdate.replace(':id', history.id));
    if (history.historyType == 'Expense' && history.expense?.type == 'Buy')
      navigate(appRoute.page.expenseBuy.replace(':id', history.id));
  };

  useEffect(() => {
    if (dataSource) {
      let list: TimelineItemProps[] = [];
      dataSource.histories?.forEach(history => {
        const child = (
          <Space
            direction='vertical'
            onClick={() => handleEdit(history)}
          >
            <Space>
              <Typography.Text strong>
                {dayjs(history.dateTime)
                  .locale(language == 'en' ? 'en' : 'fa')
                  .toNow(true)}{' '}
                {t('timelineTab.ago')}
              </Typography.Text>
              <Divider type='vertical' />
              <Typography.Text>{tString('historyType.' + history.historyType.toLowerCase())}</Typography.Text>
              {history.historyType == 'Expense' && (
                <>
                  <Divider type='vertical' />
                  <Typography.Text>{tString('expenseType.' + history.expense?.type.toLowerCase())}</Typography.Text>
                </>
              )}
            </Space>

            {history.historyType == 'Notification' && history.note == 'register' && (
              <Typography.Text>{t('message.userRegister')}</Typography.Text>
            )}

            {history.historyType == 'Fuel' && (
              <Typography.Text>
                {t('timelineTab.fuelCaption')
                  .replace('{1}', Number(history.fuel?.liters).toString())
                  .replace('{2}', history.price?.toString().replace(REGEX_SEPARATE_NUMBER, ','))
                  .replace('{3}', t('message.price'))
                  .replace('{4}', history.distance?.toString())}
              </Typography.Text>
            )}

            {history.historyType == 'Expense' && (
              <Typography.Text>
                {history.price?.toString().replace(REGEX_SEPARATE_NUMBER, ',')} {t('message.price')}
              </Typography.Text>
            )}
          </Space>
        );
        list.push({ children: child });
      });
      setTimeLine(list);
    }
  }, [dataSource]);

  if (emptyParking) {
    return <EmptyParking />;
  }

  return (
    <>
      <SelectVehicle />

      <Spin spinning={isPending}>
        <Timeline
          style={{ marginTop: '1rem' }}
          items={timeLine}
        />
      </Spin>
    </>
  );
};

export default TimeLinePage;
