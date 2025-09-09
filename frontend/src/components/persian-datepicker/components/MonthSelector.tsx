import React from 'react';
import { persianMonthNames } from '@components/persian-datepicker/components/jalaliUtils';
import { usePersianDateContext } from '../PersianDateContext';
import YearsViewHeading from './YearsViewHeading';
import styles from './../PersianCalendar.module.scss';
import { Button } from 'antd';

const MonthSelector: React.FC = () => {
  const { setCalendarMode, setSelectedDate, selectedDate } = usePersianDateContext();

  const handleClick = (monthNo: number) => {
    setSelectedDate({ ...selectedDate!, month: monthNo });
    setCalendarMode('days');
  };

  return (
    <div className='month-selector'>
      <YearsViewHeading />
      <div className={styles.months}>
        {persianMonthNames.map((name, key) => {
          return (
            <Button
              key={key}
              type={selectedDate.month ? 'default' : 'primary'}
              onClick={() => handleClick(key + 1)}
              size='small'
            >
              {name}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default MonthSelector;
