import React from 'react';
import { Button } from 'antd';
import { toPersianDigits } from '@components/persian-datepicker/components/jalaliUtils';
import { usePersianDateContext } from '../PersianDateContext';
import styles from './../PersianCalendar.module.scss';

const YearsViewHeading: React.FC = () => {
  const { nextYear, prevYear, selectedDate, setCalendarMode } = usePersianDateContext();

  return (
    <div className={styles.heading}>
      <Button
        type='link'
        title='سال قبل'
        className={styles.prev}
        onClick={prevYear}
      >
        سال قبل
      </Button>
      <Button
        className={styles.title}
        onClick={() => setCalendarMode('days')}
      >
        {toPersianDigits(selectedDate.year)}
      </Button>
      <Button
        type='link'
        title='سال بعد'
        className={styles.next}
        onClick={nextYear}
      >
        سال بعد
      </Button>
    </div>
  );
};

export default YearsViewHeading;
