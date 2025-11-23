import dayjs from 'dayjs';
import { Spin, Typography } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleLastFuel } from '@services/history/historyQuery';
import { fieldAsMoney } from '@utils/commonUtils';

const LastFuel: React.FC = () => {
  const { t, tString, language } = useTranslation();

  // query
  const { data: dataSource, isPending } = useVehicleLastFuel(true);

  if (!dataSource) {
    return <>{t('operationTab.fuelFirstTime')}</>;
  }

  return (
    <>
      {isPending ? (
        <Spin style={{ width: '100%' }} />
      ) : (
        <>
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
        </>
      )}
    </>
  );
};

export default LastFuel;
