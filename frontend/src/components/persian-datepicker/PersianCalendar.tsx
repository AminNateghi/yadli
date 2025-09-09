import React, { useEffect, useMemo, useRef, useCallback } from 'react';
import {
  DateProps,
  getMonthFirstWeekday,
  jalaliMonthLength,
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
  const { selectedDate, setSelectedDate, calendarMode, setCalendarMode } = usePersianDateContext();
  const wrapperRef = useRef<HTMLDivElement>(null);

  // const [selectedDay, setSelectedDay] = useState<number | null>(value?.day || null);

  const selectDay = useCallback(
    (day: number) => {
      // Check if the selected day is in a different month
      if (day && day !== selectedDate?.day) {
        setSelectedDate({ ...selectedDate!, day: day });
      }
      setSelectedDate({ ...selectedDate, day: day ?? 1 });
    },
    [selectedDate]
  );

  const handleClickOnDay = useCallback(
    (day: number) => {
      selectDay(day);
      if (onSelect) {
        onSelect({ year: selectedDate?.year!, month: selectedDate?.month!, day: day });
      }
    },
    [selectDay, onSelect]
  );

  useEffect(() => {
    if (value && value?.day !== selectedDate.day) {
      selectDay(value.day);
    } else if (value && value?.month !== selectedDate?.month) {
      setSelectedDate({ ...selectedDate, month: value.month });
    } else if (minDate && minDate !== selectedDate && selectedDate == minDate) {
      setSelectedDate({ ...selectedDate, month: minDate.month });
    }
  }, [value, minDate]);

  // Handle "click outside" logic with hooks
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
  }, [onClickOutside]);

  const days = useMemo(() => jalaliMonthLength(selectedDate?.year!, selectedDate?.month!), [selectedDate]);

  // Render logic as a single function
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

    for (let day = 1; day <= days; day++) {
      const isCurrentMonth = selectedDate?.month === selectedDate?.month;
      const isDisabled = (minDate ? day < minDate.day : false) || (maxDate ? day > maxDate.day : false);
      const isSelected = selectedDate.day ? selectedDate.day == day : false;

      list.push(
        <Day
          key={day}
          day={day}
          disabled={isDisabled}
          // selected={isSelected}
          onClick={handleClickOnDay}
        />
      );
    }
    return list;
  };

  const renderDays = () => {
    return (
      <>
        <MonthsViewHeading
        // styles={styles}
        // month={selectedDate?.month!}
        />
        <WeekHeader
        // styles={styles}
        />
        <div className={styles.daysContainer}>{renderDaysItem()}</div>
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
