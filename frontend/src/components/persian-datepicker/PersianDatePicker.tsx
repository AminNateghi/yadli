import dayjs from 'dayjs';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Input, InputRef } from 'antd';
import { DateProps, toGregorian, toJalali } from '@components/persian-datepicker/components/jalaliUtils';
import { PersianDateProvider } from './PersianDateContext';
import PersianCalendar from './PersianCalendar';

interface GregorianDateProps {
  year: number;
  month: number;
  day: number;
}

interface Props {
  value?: string | null;
  minDate?: DateProps;
  maxDate?: DateProps;
  defaultMonth?: DateProps;
  readonly?: boolean;
  disabled?: boolean;
  placeholder?: string;
  onChange?: (date: { jalali: DateProps; gregorian: GregorianDateProps; date: Date } | null) => void;
}

// Type guard for Jalali DateProps
const isJalaliDateProps = (object: any): object is DateProps => {
  return typeof object === 'object' && object !== null && 'year' in object && 'month' in object && 'day' in object;
};

const formatDate = (date: DateProps | null): string => {
  if (date && isJalaliDateProps(date)) {
    const { year, month, day } = date;
    return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
  }
  return '';
};

const PersianDatePicker: React.FC<Props> = ({
  value,
  minDate: min,
  maxDate: max,
  readonly = false,
  disabled = false,
  placeholder,
  onChange,
}) => {
  const inputRef = useRef<InputRef | null>(null);
  const [isOpen, setOpen] = useState<boolean>(false);

  const [currentJalaliValue, setCurrentJalaliValue] = useState<DateProps | null>(null);

  useEffect(() => {
    if (value !== undefined && value !== null && value !== '') {
      const g = dayjs(value);
      if (g.isValid()) {
        const jalali = toJalali(g.year(), g.month() + 1, g.date());
        setCurrentJalaliValue(jalali);
      } else {
        setCurrentJalaliValue(null);
      }
    } else if (value === null || value === '') {
      setCurrentJalaliValue(null);
    }
  }, [value]);

  const updateDateValue = (jalali: DateProps | null) => {
    if (onChange) {
      if (jalali) {
        const gregorian = toGregorian(jalali.year, jalali.month, jalali.day);
        setCurrentJalaliValue(jalali);

        onChange({
          jalali: jalali,
          gregorian: gregorian as GregorianDateProps,
          date: new Date(gregorian.year, gregorian.month - 1, gregorian.day),
        });
      } else {
        setCurrentJalaliValue(null);
        onChange(null);
      }
    }
  };

  const handleSelectDay = useCallback(
    (selectedDate: DateProps) => {
      updateDateValue(selectedDate);
      setOpen(false);
    },
    [updateDateValue]
  );

  const handleInputClick = useCallback(() => {
    if (!disabled) {
      setOpen(true);
    }
  }, [disabled]);

  const handleOutsideClick = useCallback(() => {
    setOpen(false);
  }, []);

  const renderInput = () => {
    return (
      <Input
        type='text'
        ref={inputRef}
        onClick={handleInputClick}
        value={formatDate(currentJalaliValue)}
        placeholder={placeholder}
        readOnly={readonly}
        disabled={disabled}
      />
    );
  };

  const renderCalendar = () => {
    if (!isOpen) return null;
    return (
      <PersianCalendar
        minDate={min}
        maxDate={max}
        value={currentJalaliValue}
        onSelect={handleSelectDay}
        onClickOutside={handleOutsideClick}
      />
    );
  };

  return (
    <PersianDateProvider initialDateProp={currentJalaliValue}>
      <div style={{ position: 'relative' }}>
        {renderInput()}
        {renderCalendar()}
      </div>
    </PersianDateProvider>
  );
};

export default PersianDatePicker;
