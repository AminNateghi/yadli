import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Input, InputRef } from 'antd';
import { DateProps, toGregorian } from '@components/persian-datepicker/components/jalaliUtils';
import { PersianDateProvider } from './PersianDateContext';
import PersianCalendar from './PersianCalendar';

interface Props {
  value?: DateProps | null;
  defaultValue?: DateProps;
  minDate?: DateProps;
  maxDate?: DateProps;
  defaultMonth?: DateProps;
  readonly?: boolean;
  disabled?: boolean;
  returnAsGregorian?: boolean;
  onChange?: (date: string) => void;
  onFocus?: () => void;
  onBlur?: (event: React.FocusEvent) => void;
}

// Ensure GregorianDate type is accurate (using gy, gm, gd)
type GregorianDate = { gy: number; gm: number; gd: number };

// Type guard for Jalali DateProps (uses year, month, day)
function isJalaliDateProps(object: any): object is DateProps {
  return typeof object === 'object' && object !== null && 'year' in object && 'month' in object && 'day' in object;
}

// Type guard for GregorianDate (uses gy, gm, gd)
function isGregorianDate(object: any): object is GregorianDate {
  return typeof object === 'object' && object !== null && 'gy' in object && 'gm' in object && 'gd' in object;
}

const formatDate = (date: DateProps | GregorianDate): string => {
  // 1. Check if it's a JALALI date (for display in Input)
  if (isJalaliDateProps(date)) {
    const { year, month, day } = date;
    return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
  }

  // 2. Check if it's a GREGORIAN date (for onChange output)
  if (isGregorianDate(date)) {
    const { gy, gm, gd } = date;
    return `${gy}-${gm.toString().padStart(2, '0')}-${gd.toString().padStart(2, '0')}`;
  }

  // 3. date as string ext: 2020-01-20
  return date;
};

const PersianDatePicker: React.FC<Props> = ({
  value,
  defaultValue,
  minDate: min,
  maxDate: max,
  readonly = false,
  disabled = false,
  returnAsGregorian = false,
  onChange,
  onFocus,
  onBlur,
}) => {
  const initialDate = value || defaultValue || null;
  const initialDisplayValue = initialDate ? formatDate(initialDate) : '';
  const inputRef = useRef<InputRef | null>(null);

  const [isOpen, setOpen] = useState<boolean>(false);
  const [momentValue, setMomentValue] = useState<DateProps | null>(initialDate);
  const [inputValue, setInputValue] = useState<string>(initialDisplayValue);

  // Sync state with value prop
  useEffect(() => {
    setMomentValue(value || null);
    setInputValue(value ? formatDate(value) : '');
  }, [value]);

  const updateDateValue = (newValue: DateProps | null) => {
    if (onChange) {
      if (newValue) {
        const gregorian = toGregorian(newValue.year, newValue.month, newValue.day);
        if (returnAsGregorian) {
          onChange(formatDate(gregorian));
          setMomentValue(gregorian);
          setInputValue(formatDate(gregorian));
        } else {
          onChange(formatDate(newValue));
          setMomentValue(newValue);
          setInputValue(formatDate(newValue));
        }
      } else {
        onChange('');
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

  const handleFocus = onFocus;
  const handleBlur = onBlur;
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const renderInput = () => {
    return (
      <Input
        type='text'
        ref={inputRef}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChange={handleInputChange}
        onClick={handleInputClick}
        value={inputValue}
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
        value={momentValue}
        onSelect={handleSelectDay}
        onClickOutside={handleOutsideClick}
      />
    );
  };

  return (
    <PersianDateProvider initialDateProp={momentValue || defaultValue}>
      <div style={{ position: 'relative' }}>
        {renderInput()}
        {renderCalendar()}
      </div>
    </PersianDateProvider>
  );
};

export default PersianDatePicker;
