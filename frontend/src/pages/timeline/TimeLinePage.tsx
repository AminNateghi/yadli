import { useEffect, useState } from 'react';
import { BellIcon } from '@assets/icons/BellIcon';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Menu } from '@components/menu/Menu';
import { Result, Space, Spin, Timeline, TimelineItemProps, Typography } from 'antd';
import { useVehicleHistory } from '@services/history/historyQuery';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { REGEX_SEPARATE_NUMBER } from '@utils/_constant';
import { useNavigateFunction } from '@utils/navigation';
import { appRoute } from '@utils/appRouter';

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/fa';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
dayjs.extend(relativeTime);

const TimeLinePage: React.FC = () => {
  const navigate = useNavigateFunction();
  const { t, tString, language } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const [timeLine, setTimeLine] = useState<TimelineItemProps[]>([]);

  // query
  const { data: dataSource, isPending } = useVehicleHistory(true);

  useEffect(() => {
    setTitle(t('timelineTab.title'));
    setLeftButtons(<Menu />);
    setRightButtons(<BellIcon />);
  }, []);

  const handleEdit = (id: string) => {
    navigate(appRoute.page.fuelUpdate.replace(':id', id));
  };

  useEffect(() => {
    if (dataSource) {
      let list: TimelineItemProps[] = [];
      dataSource.histories?.forEach(history => {
        const child = (
          <Space
            direction='vertical'
            onClick={() => handleEdit(history.id)}
          >
            <Space>
              <Typography.Text strong>
                {dayjs(history.dateTime)
                  .locale(language == 'en' ? 'en' : 'fa')
                  .toNow(true)}{' '}
                {t('timelineTab.ago')}
              </Typography.Text>
              <Typography.Text>{tString('historyType.' + history.historyType.toLowerCase())}</Typography.Text>
            </Space>
            <Typography.Text>
              {t('timelineTab.fuelCaption')
                .replace('{1}', Number(history.fuel?.liters).toString())
                .replace('{2}', history.price?.toString().replace(REGEX_SEPARATE_NUMBER, ','))
                .replace('{3}', t('message.price'))
                .replace('{4}', history.distance?.toString())}
            </Typography.Text>
          </Space>
        );
        list.push({ children: child });
      });
      setTimeLine(list);
    }

    if (dataSource?.histories?.length! <= 0) {
      navigate(appRoute.page.emptyParking);
    }
  }, [dataSource]);

  if (dataSource?.histories?.length! <= 0) {
    return (
      <Result
        status='404'
        title={t('timelineTab.emptyTitle')}
        subTitle={t('timelineTab.emptyDescription')}
      />
    );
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
