import dayjs from 'dayjs';
import { Skeleton, Space, Typography } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleLastFuel } from '@services/history/historyQuery';
import { fieldAsMoney } from '@utils/commonUtils';

const LastFuel: React.FC = () => {
  const { t, tString, language } = useTranslation();

  // query
  const { data: dataSource, isPending } = useVehicleLastFuel(true);

  if (!dataSource && !isPending) {
    return <>{t('operationTab.fuelFirstTime')}</>;
  }

  return (
    <Skeleton
      active
      loading={isPending}
      paragraph={{ rows: 1 }}
    >
      <Space orientation='vertical'>
        <Typography.Text type='secondary'>{t('operationTab.fuelPreviousTransaction')} </Typography.Text>
        <Typography.Text>
          {t('operationTab.fuelCaption')
            .replace(
              '{1}',
              dayjs(dataSource?.data?.dateTime)
                .locale(language == 'en' ? 'en' : 'fa')
                .toNow(true)
            )
            .replace('{2}', Number(dataSource?.data?.liters).toString())
            .replace('{3}', tString(`fuelType.${dataSource?.data?.fuelType?.toLowerCase()}`))
            .replace('{4}', fieldAsMoney(dataSource?.data?.price, t))}
        </Typography.Text>
      </Space>
    </Skeleton>
  );
};

export default LastFuel;
