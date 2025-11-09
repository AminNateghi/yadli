import React, { useEffect, useMemo, useRef, useCallback } from 'react';
import { Button, Flex } from 'antd';
import {
  DateProps,
  getMonthFirstWeekday,
  jalaliMonthLength,
  toJalali,
} from '@components/persian-datepicker/components/jalaliUtils';
import { usePersianDateContext } from './PersianDateContext';
import MonthsViewHeading from './components/MonthsViewHeading';
import WeekHeader from './components/WeekHeader';
import MonthSelector from './components/MonthSelector';
import Day from './components/Day';
import styles from './PersianCalendar.module.scss';

interface Props {
  minDate?: DateProps;
  maxDate?: DateProps;
  value?: DateProps | null;
  onSelect?: (day: DateProps) => void;
  onClickOutside?: (event: MouseEvent) => void;
}

const PersianCalendar: React.FC<Props> = ({ minDate, maxDate, value, onSelect, onClickOutside }) => {
  const { selectedDate, setSelectedDate, calendarMode, setCalendarMode, setDefaultDate } = usePersianDateContext();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const handleClickOnDay = useCallback(
    (day: number) => {
      // 1. Define the final new date object (using current year/month from context state)
      const newSelectedDate: DateProps = { year: selectedDate.year, month: selectedDate.month, day: day };

      // 2. Update context state
      setSelectedDate(newSelectedDate);

      // 3. Fire onSelect with the guaranteed correct, new date object
      if (onSelect) {
        onSelect(newSelectedDate);
      }
    },
    [onSelect, selectedDate.year, selectedDate.month, setSelectedDate]
  );

  // Update logic to use setDefaultDate for robust initial/prop value handling
  useEffect(() => {
    if (value) {
      setDefaultDate(value);
    }
  }, [value, setDefaultDate]);

  // Handle "click outside" logic
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        if (onClickOutside) {
          onClickOutside(event);
        }
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      setCalendarMode('days');
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [onClickOutside, setCalendarMode]);

  const days = useMemo(
    () => jalaliMonthLength(selectedDate.year, selectedDate.month),
    [selectedDate.year, selectedDate.month]
  );

  const handleToday = () => {
    const now = new Date();
    const n = toJalali(now.getFullYear(), now.getMonth() + 1, now.getDate());
    setDefaultDate(n);
    onSelect!(n);
  };

  // Render functions
  const renderMonthSelector = () => {
    return <MonthSelector />;
  };

  const renderDaysItem = () => {
    const list = [];
    const dayOfWeek = getMonthFirstWeekday(selectedDate);

    for (let blank = 0; blank < dayOfWeek; blank++) {
      list.push(
        <div
          key={`blank-${blank}`}
          className={styles.days}
        />
      );
    }

    // Min/Max day checks:
    const isCurrentMonthMin = minDate && minDate.year === selectedDate.year && minDate.month === selectedDate.month;
    const isCurrentMonthMax = maxDate && maxDate.year === selectedDate.year && maxDate.month === selectedDate.month;

    // Fixed non-null assertion issue by using ternary operator (since the checks confirm minDate/maxDate exist)
    const minDay = isCurrentMonthMin ? minDate!.day : 1;
    const maxDay = isCurrentMonthMax ? maxDate!.day : days;

    for (let day = 1; day <= days; day++) {
      const isDisabled = day < minDay || day > maxDay;
      // selectedDate is guaranteed to be a valid DateProps object
      const isSelected = selectedDate.day === day;

      list.push(
        <Day
          key={day}
          day={day}
          disabled={isDisabled}
          isSelected={isSelected}
          onClick={handleClickOnDay}
        />
      );
    }
    return list;
  };

  const renderDays = () => {
    return (
      <>
        <MonthsViewHeading />
        <WeekHeader />
        <div className={styles.daysContainer}>{renderDaysItem()}</div>
        <Flex justify='center'>
          <Button
            type='text'
            style={{ marginTop: 5 }}
            onClick={handleToday}
          >
            امروز
          </Button>
        </Flex>
      </>
    );
  };

  return (
    <div
      className={styles.calendar}
      ref={wrapperRef}
    >
      {calendarMode === 'monthSelector' ? renderMonthSelector() : renderDays()}
    </div>
  );
};

export default PersianCalendar;
