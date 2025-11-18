import dayjs from 'dayjs';
import { Spin, Typography } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleLastExpense } from '@services/history/historyQuery';
import { fieldAsMoney } from '@utils/commonUtils';

const LastExpense: React.FC = () => {
  const { t, tString, language } = useTranslation();

  // query
  const { data: dataLastExpense, isFetching: isFetchingExpense } = useVehicleLastExpense(true);

  if (!dataLastExpense) {
    return <>{t('operationTab.expenseFirstTime')}</>;
  }

  return (
    <>
      {isFetchingExpense ? (
        <Spin style={{ width: '100%' }} />
      ) : (
        <>
          <Typography.Text type='secondary'>{t('operationTab.expensePreviousTransaction')} </Typography.Text>
          <Typography.Text>
            {t('operationTab.expenseCaption')
              .replace(
                '{1}',
                dayjs(dataLastExpense?.data?.dateTime)
                  .locale(language == 'en' ? 'en' : 'fa')
                  .toNow(true)
              )
              .replace('{2}', tString(`expenseType.${dataLastExpense?.data?.expenseType?.toLowerCase()}`))
              .replace('{3}', fieldAsMoney(dataLastExpense?.data?.price, t))}
          </Typography.Text>
        </>
      )}
    </>
  );
};

export default LastExpense;
