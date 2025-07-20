import { useTranslation } from '@components/language-switcher/useTranslation';
import appRoute from '@utils/appRouter';
import { useNavigateFunction } from '@utils/navigation';
import { Button, Result } from 'antd';
import React from 'react';

const WithoutVehicle: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigateFunction();

  const handleAddVehicle = () => {
    navigate(appRoute.page.vehicleCreate);
  };

  return (
    <Result
      title={t('withoutVehicle.title')}
      extra={
        <Button
          type='primary'
          onClick={handleAddVehicle}
        >
          {t('withoutVehicle.add')}
        </Button>
      }
    />
  );
};

export default WithoutVehicle;
