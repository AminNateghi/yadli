import React from 'react';
import { Button, Result } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { appRoute } from '@utils/appRouter';
import { useNavigateFunction } from '@utils/navigationUtils';

const EmptyParking: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigateFunction();

  const handleAddVehicle = () => {
    navigate(appRoute.page.vehicleCreate);
  };

  return (
    <Result
      status='404'
      subTitle={t('withoutVehicle.title')}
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

export default EmptyParking;
