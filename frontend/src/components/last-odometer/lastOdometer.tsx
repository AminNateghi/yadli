import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleLastOdometer } from '@services/history/historyQuery';
import { REGEX_SEPARATE_NUMBER } from '@utils/_constant';
import { Skeleton, Space } from 'antd';

const LastOdometer = () => {
  const { t } = useTranslation();

  // query
  const { data: dataLastOdometer, isFetching } = useVehicleLastOdometer(true);

  return (
    <Space size={2}>
      {t('vehicle.lastOdometer')}
      {isFetching ? (
        <Skeleton.Input
          active
          size='small'
        />
      ) : (
        `${dataLastOdometer?.toString().replace(REGEX_SEPARATE_NUMBER, ',')}`
      )}
    </Space>
  );
};

export default LastOdometer;
