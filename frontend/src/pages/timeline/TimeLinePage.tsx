import dayjs from 'dayjs';
import { ReactNode, useEffect, useState } from 'react';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Menu } from '@components/menu/Menu';
import { Divider, Space, Spin, theme, Timeline, TimelineItemProps, Typography } from 'antd';
import { useVehicleHistory } from '@services/history/historyQuery';
import { useNavigateFunction } from '@utils/navigationUtils';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { appRoute } from '@utils/appRouter';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { History } from '@shared/dist';
import { fieldAsDistance, fieldAsLiter, fieldAsMoney } from '@utils/commonUtils';
import { FuelIcon } from '@assets/icons/FuelIcon';
import { MoneyIcon } from '@assets/icons/MoneyIcon';
import { ServiceIcon } from '@assets/icons/ServiceIcon';
import { ChatIcon } from '@assets/icons/ChatIcon';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import NotifyButton from '@components/menu/NotifyButton';
import EmptyParking from '@pages/vehicles/EmptyParking';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/fa';
dayjs.extend(relativeTime);

const TimeLinePage: React.FC = () => {
  const navigate = useNavigateFunction();
  const { t, tString, language } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const { emptyParking } = useVehicleContext();
  const [timeLine, setTimeLine] = useState<TimelineItemProps[]>([]);

  const { token } = theme.useToken();

  // query
  const { data: dataSource, isLoading } = useVehicleHistory(true);

  useEffect(() => {
    setTitle(t('timelineTab.title'));
    setLeftButtons(<Menu />);
    setRightButtons(<NotifyButton />);
    setNavigationVisible(true);
  }, []);

  const handleEdit = (history: History) => {
    if (history.historyType == 'Fuel') navigate(appRoute.page.fuelUpdate.replace(':id', history.id));
    if (history.historyType == 'Expense' && history.expense?.type != 'Buy' && history.expense?.type != 'Sell')
      navigate(appRoute.page.expenseUpdate.replace(':id', history.id));
    if (history.historyType == 'Expense' && history.expense?.type == 'Buy')
      navigate(appRoute.page.expenseBuy.replace(':id', history.id));
    if (history.historyType == 'Service') navigate(appRoute.page.serviceUpdate.replace(':id', history.id));
  };

  useEffect(() => {
    if (dataSource) {
      let list: TimelineItemProps[] = [];
      dataSource.histories?.forEach(history => {
        const child = (
          <Space
            orientation='vertical'
            onClick={() => handleEdit(history)}
          >
            <Space>
              <Typography.Text strong>
                {dayjs(history.dateTime)
                  .locale(language == 'en' ? 'en' : 'fa')
                  .toNow(true)}{' '}
                {t('timelineTab.ago')}
              </Typography.Text>
              <Divider orientation='vertical' />
              <Typography.Text>{tString('historyType.' + history.historyType.toLowerCase())}</Typography.Text>
            </Space>

            {history.historyType == 'Notification' && history.note == 'register' && (
              <Typography.Text>{t('message.userRegister')}</Typography.Text>
            )}

            {history.historyType == 'Notification' && history.note != 'register' && (
              <Typography.Text>{history.note}</Typography.Text>
            )}

            {history.historyType == 'Fuel' && (
              <>
                {history.fuel?.distance! > 0 && (
                  <Typography.Text>
                    {fieldAsDistance(history.fuel?.distance, t)}
                    <Divider orientation='vertical' />({t('message.consumption')}{' '}
                    {fieldAsLiter(history.fuel?.avgConsumption, t)})
                  </Typography.Text>
                )}
                <Typography.Text>
                  {fieldAsLiter(history.fuel?.liters, t)}
                  <Divider orientation='vertical' />
                  {fieldAsMoney(history.price, t)}
                </Typography.Text>
              </>
            )}

            {history.historyType == 'Expense' && (
              <Typography.Text>
                {tString('expenseType.' + history.expense?.type)}
                <Divider orientation='vertical' />
                {fieldAsMoney(history.price, t)}
              </Typography.Text>
            )}

            {history.historyType == 'Service' && (
              <Typography.Text>
                {tString('serviceType.' + history.service?.type)}
                <Divider orientation='vertical' />
                {fieldAsMoney(history.price, t)}
              </Typography.Text>
            )}
          </Space>
        );

        function icon(): ReactNode {
          let result = <></>;
          if (history.historyType == 'Notification')
            result = (
              <div>
                <ChatIcon
                  size={20}
                  color={token.colorPrimary}
                />
              </div>
            );
          if (history.historyType == 'Fuel')
            result = (
              <div>
                <FuelIcon
                  size={20}
                  color={token.colorPrimary}
                />
              </div>
            );
          if (history.historyType == 'Expense')
            result = (
              <div>
                <MoneyIcon
                  size={20}
                  color={token.colorPrimary}
                />
              </div>
            );
          if (history.historyType == 'Service')
            result = (
              <div>
                <ServiceIcon
                  size={20}
                  color={token.colorPrimary}
                />
              </div>
            );
          return result;
        }

        list.push({ content: child, icon: icon() });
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

      <Spin spinning={isLoading}>
        <Timeline
          style={{ margin: '1rem' }}
          items={timeLine}
        />
      </Spin>
    </>
  );
};

export default TimeLinePage;
