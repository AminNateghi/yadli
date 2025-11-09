import React from 'react';
import { Button } from 'antd';
import { persianMonthNames } from '@components/persian-datepicker/components/jalaliUtils';
import { usePersianDateContext } from '../PersianDateContext';
import YearsViewHeading from './YearsViewHeading';
import styles from './../PersianCalendar.module.scss';

const MonthSelector: React.FC = () => {
  const { setCalendarMode, setSelectedDate, selectedDate } = usePersianDateContext();

  const handleClick = (monthNo: number) => {
    setSelectedDate(prev => ({ ...prev, month: monthNo }));
    setCalendarMode('days');
  };

  return (
    <div className='month-selector'>
      <YearsViewHeading />
      <div className={styles.months}>
        {persianMonthNames.map((name, key) => {
          const monthIndex = key + 1;
          const isSelected = selectedDate.month === monthIndex;

          return (
            <Button
              key={key}
              onClick={() => handleClick(monthIndex)}
              size='small'
              type={isSelected ? 'primary' : 'default'}
              className={styles.monthBtn}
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
