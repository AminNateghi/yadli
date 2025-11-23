import dayjs from 'dayjs';
import { Spin, Typography } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleLastService } from '@services/history/historyQuery';
import { fieldAsMoney } from '@utils/commonUtils';

const LastService: React.FC = () => {
  const { t, tString, language } = useTranslation();

  // query
  const { data: dataSource, isPending } = useVehicleLastService(true);

  if (!dataSource) {
    return <>{t('operationTab.serviceFirstTime')}</>;
  }

  return (
    <>
      {isPending ? (
        <Spin style={{ width: '100%' }} />
      ) : (
        <>
          <Typography.Text type='secondary'>{t('operationTab.servicePreviousTransaction')} </Typography.Text>
          <Typography.Text>
            {t('operationTab.serviceCaption')
              .replace(
                '{1}',
                dayjs(dataSource?.data?.dateTime)
                  .locale(language == 'en' ? 'en' : 'fa')
                  .toNow(true)
              )
              .replace('{2}', tString(`serviceType.${dataSource?.data?.serviceType?.toLowerCase()}`))
              .replace('{3}', fieldAsMoney(dataSource?.data?.price, t))}
          </Typography.Text>
        </>
      )}
    </>
  );
};

export default LastService;
