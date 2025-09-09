import React from 'react';
import { Button } from 'antd';
import { persianMonthNames, toPersianDigits } from '@components/persian-datepicker/components/jalaliUtils';
import { usePersianDateContext } from '../PersianDateContext';
import styles from './../PersianCalendar.module.scss';

const MonthsViewHeading: React.FC = () => {
  const { nextMonth, prevMonth, setCalendarMode, selectedDate } = usePersianDateContext();

  const handleMonthClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setCalendarMode('monthSelector');
  };

  return (
    <div className={styles.heading}>
      <Button
        type='link'
        className={styles.prev}
        onClick={prevMonth}
      >
        ماه قبل
      </Button>

      <Button
        onClick={handleMonthClick}
      >
        {persianMonthNames[selectedDate.month-1]} {toPersianDigits(selectedDate.year)}
      </Button>

      <Button
        type='link'
        className={styles.next}
        onClick={nextMonth}
      >
        ماه بعد
      </Button>
    </div>
  );
};

export default MonthsViewHeading;
