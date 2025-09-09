import React from 'react';
import styles from './../PersianCalendar.module.scss';

const weekNames = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];

const WeekHeader: React.FC = () => {
  return (
    <div className={styles.daysOfWeek}>
      {weekNames.map((name, key) => (
        <div key={key}>{name}</div>
      ))}
    </div>
  );
};

export default WeekHeader;
