import dayjs from 'dayjs';
import { Spin, Typography } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleLastFuel } from '@services/history/historyQuery';
import { fieldAsMoney } from '@utils/commonUtils';

const LastFuel: React.FC = () => {
  const { t, tString, language } = useTranslation();
  const { data: dataLastFuel, isFetching: isFetchingFuel } = useVehicleLastFuel(true);

  if (!dataLastFuel) {
    return <>{t('operationTab.fuelFirstTime')}</>;
  }

  return (
    <>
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
              .replace('{4}', fieldAsMoney(dataLastFuel?.data?.price, t))
              .replace('{5}', t('message.price'))}
          </Typography.Text>
        </>
      )}
    </>
  );
};

export default LastFuel;
