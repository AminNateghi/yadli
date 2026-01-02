import dayjs from 'dayjs';
import { Skeleton, Space, Typography } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleLastExpense } from '@services/history/historyQuery';
import { fieldAsMoney } from '@utils/commonUtils';

const LastExpense: React.FC = () => {
  const { t, tString, language } = useTranslation();

  // query
  const { data: dataSource, isPending } = useVehicleLastExpense(true);

  if (!dataSource && !isPending) {
    return <>{t('operationTab.expenseFirstTime')}</>;
  }

  return (
    <Skeleton
      active
      loading={isPending}
      paragraph={{ rows: 1 }}
    >
      <Space orientation='vertical'>
        <Typography.Text type='secondary'>{t('operationTab.expensePreviousTransaction')} </Typography.Text>
        <Typography.Text>
          {t('operationTab.expenseCaption')
            .replace(
              '{1}',
              dayjs(dataSource?.data?.dateTime)
                .locale(language == 'en' ? 'en' : 'fa')
                .toNow(true)
            )
            .replace('{2}', tString(`expenseType.${dataSource?.data?.expenseType?.toLowerCase()}`))
            .replace('{3}', fieldAsMoney(dataSource?.data?.price, t))}
        </Typography.Text>
      </Space>
    </Skeleton>
  );
};

export default LastExpense;
