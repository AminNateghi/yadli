import { useTranslation } from '@components/language-switcher/useTranslation';
import { ServiceType } from '@shared/dist';
import { serviceNeedToCheck } from '@utils/optionsItemsUtils';
import { Alert } from 'antd';

interface Props {
  serviceType: ServiceType;
}

const ReminderServiceSuggestion: React.FC<Props> = ({ serviceType }) => {
  const { tString } = useTranslation();

  return (
    <>
      {serviceNeedToCheck.includes(serviceType) && (
        <Alert
          showIcon
          type='info'
          description={tString(`serviceSuggestion.${serviceType}`)}
          style={{ marginBottom: 16 }}
        />
      )}
    </>
  );
};

export default ReminderServiceSuggestion;
