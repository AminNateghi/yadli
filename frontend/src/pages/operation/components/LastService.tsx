import dayjs from 'dayjs';
import { Skeleton, Space, Typography } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleLastService } from '@services/history/historyQuery';
import { fieldAsMoney } from '@utils/commonUtils';

const LastService: React.FC = () => {
  const { t, tString, language } = useTranslation();

  // query
  const { data: dataSource, isPending } = useVehicleLastService(true);

  if (!dataSource && !isPending) {
    return <>{t('operationTab.serviceFirstTime')}</>;
  }

  return (
    <Skeleton
      active
      loading={isPending}
      paragraph={{ rows: 1 }}
    >
      <Space orientation='vertical'>
        <Typography.Text type='secondary'>{t('operationTab.servicePreviousTransaction')} </Typography.Text>
        <Typography.Text>
          {t('operationTab.serviceCaption')
            .replace(
              '{1}',
              dayjs(dataSource?.data?.dateTime)
                .locale(language == 'en' ? 'en' : 'fa')
                .toNow(true)
            )
            .replace('{2}', tString(`serviceType.${dataSource?.data?.serviceType}`))
            .replace('{3}', fieldAsMoney(dataSource?.data?.price, t))}
        </Typography.Text>
      </Space>
    </Skeleton>
  );
};

export default LastService;
