import { useState } from 'react';
import { ServiceType } from '@shared/dist';
import { Button, Form, Input, Popover, Space, Typography } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/fa';
dayjs.extend(relativeTime);

interface Props {
  serviceType: ServiceType;
}

const ServiceTypeTires: React.FC<Props> = ({ serviceType }) => {
  const { t, language } = useTranslation();
  const [remainingTime, setRemainingTime] = useState<string>('');

  const handleCalculate = (value: string) => {
    if (value.length != 4) {
      setRemainingTime('');
      return;
    }

    const weekPart = Number(value.substring(0, 2));
    const yearPart = Number('20' + value.substring(2, 4));
    const daysNumber = weekPart * 7;
    const productDate = dayjs(yearPart + '-01-30').add(daysNumber, 'days');

    const captionRemaining =
      dayjs(productDate)
        .locale(language == 'en' ? 'en' : 'fa')
        .toNow(true) +
      ' ' +
      t('timelineTab.ago');

    setRemainingTime(captionRemaining);
  };

  return (
    <>
      {serviceType == 'Tires' && (
        <Form.Item
          label={t('serviceForm.tireExpire')}
          help={t('serviceForm.tireExpirePlaceholder')}
        >
          <Space>
            <Input
              type='number'
              maxLength={4}
              onChange={value => handleCalculate(value.target.value)}
              style={{ width: 100 }}
            />

            {remainingTime && (
              <>
                <Typography.Text>{remainingTime}</Typography.Text>
                <Popover
                  trigger='click'
                  content={t('serviceSuggestion.Tires')}
                >
                  <Button
                    type='default'
                    size='small'
                    icon={'?'}
                  />
                </Popover>
              </>
            )}
          </Space>
        </Form.Item>
      )}
    </>
  );
};

export default ServiceTypeTires;
