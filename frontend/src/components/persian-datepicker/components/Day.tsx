import React from 'react';
import { Button } from 'antd';
import { toPersianDigits } from '@components/persian-datepicker/components/jalaliUtils';
import styles from './../PersianCalendar.module.scss';

interface DayProps {
  day: number;
  disabled?: boolean;
  isSelected?: boolean;
  onClick?: (day: number) => void;
}

const Day: React.FC<DayProps> = ({ day, disabled = false, onClick, isSelected = false }) => {
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.nativeEvent.stopImmediatePropagation();

    if (onClick) {
      onClick(day);
    }
  };

  return (
    <Button
      onClick={handleClick}
      disabled={disabled}
      size='small'
      type={isSelected ? 'primary' : 'default'}
      className={styles.dayButton}
    >
      {toPersianDigits(day)}
    </Button>
  );
};

export default Day;
