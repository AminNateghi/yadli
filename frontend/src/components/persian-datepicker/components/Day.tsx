import React from 'react';
import { Button } from 'antd';
import { toPersianDigits } from '@components/persian-datepicker/components/jalaliUtils';
import { usePersianDateContext } from '../PersianDateContext';

interface DayProps {
  day: number;
  disabled?: boolean;
  onClick?: (day: number) => void;
}

const Day: React.FC<DayProps> = ({ day, disabled = false, onClick }) => {
  const { selectedDate, defaultDate } = usePersianDateContext();

  const selected = selectedDate.day == day && defaultDate?.month == selectedDate?.month;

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
      type={selected ? 'primary' : 'default'}
      onClick={handleClick}
      disabled={disabled}
      size='small'
    >
      {toPersianDigits(day)}
    </Button>
  );
};

export default Day;
