import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Input, InputRef } from 'antd';
import { DateProps } from '@components/persian-datepicker/components/jalaliUtils';
import { PersianDateProvider } from './PersianDateContext';
import PersianCalendar from './PersianCalendar';

interface Props {
  value?: DateProps;
  defaultValue?: DateProps;
  min?: DateProps;
  max?: DateProps;
  defaultMonth?: DateProps;
  readonly?: boolean;
  disabled?: boolean;
  onChange?: (date: DateProps | string) => void;
  onFocus?: () => void;
  onBlur?: (event: React.FocusEvent) => void;
}

const PersianDatePicker: React.FC<Props> = ({
  value,
  defaultValue,
  min,
  max,
  readonly = false,
  disabled = false,
  onChange,
  onFocus,
  onBlur,
}) => {
  const initialDisplayValue = defaultValue ? formatJalali(defaultValue) : '';
  const inputRef = useRef<InputRef | null>(null);

  const [isOpen, setOpen] = useState<boolean>(false);
  const [momentValue, setMomentValue] = useState<DateProps | null>(defaultValue!);
  const [inputValue, setInputValue] = useState<string>(initialDisplayValue);

  type JalaliDateString = `${number}-${number}-${number}`; // e.g. "1404-01-19"

  function formatJalali(date: DateProps): JalaliDateString {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${date.year}-${pad(date.month)}-${pad(date.day)}` as JalaliDateString;
  }

  useEffect(() => {
    console.log('value:', value);

    if (value !== undefined && value !== momentValue) {
      updateDateValue(value);
    }
  }, [value]);

  const updateDateValue = useCallback(
    (newValue: DateProps | null) => {
      if (onChange) {
        onChange(newValue || '');
      }
      setMomentValue(newValue);
      setInputValue(newValue ? formatJalali(newValue) : '');
    },
    [onChange]
  );

  const handleFocus = useCallback(() => {
    setOpen(true);
    if (onFocus) onFocus();
  }, [onFocus]);

  const handleBlur = useCallback(
    (event: React.FocusEvent) => {
      if (isOpen) {
        // Re-focus the input if the calendar is open
        inputRef.current?.focus();
      } else if (onBlur) {
        onBlur(event);
      }

      if (momentValue) {
        setInputValue(formatJalali(momentValue));
      }
    },
    [isOpen, momentValue, onBlur]
  );

  const handleClickOutsideCalendar = useCallback(() => {
    setOpen(false);
  }, []);

  const handleSelectDay = useCallback(
    (selectedDay: DateProps) => {
      // let newMomentValue = selectedDay

      // if (momentValue) {
      //   // Preserve time from the old value
      //   newMomentValue = ({
      //     hour: momentValue.hours(),
      //     minute: momentValue.minutes(),
      //     second: momentValue.seconds()
      //   });
      // }

      // updateMomentValue(newMomentValue);
      updateDateValue({ ...selectedDay });
      setOpen(false);
    },
    [momentValue, updateDateValue]
  );

  const handleInputChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const newInputValue = event.target.value;
    // const newMomentValue = moment(newInputValue, inputFormat);

    // TODO
    console.log(newInputValue);

    if (newInputValue) {
      // setMomentValue(newMomentValue);
    }

    setInputValue(newInputValue);
  }, []);

  const handleInputClick = useCallback(() => {
    if (!disabled) {
      setOpen(true);
    }
  }, [disabled]);

  // Render functions moved inside the component body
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
    return (
      <PersianCalendar
        minDate={min}
        maxDate={max}
        value={momentValue}
        onSelect={handleSelectDay}
        onClickOutside={handleClickOutsideCalendar}
      />
    );
  };

  return (
    <PersianDateProvider>
      {renderInput()}
      {isOpen && renderCalendar()}
    </PersianDateProvider>
  );
};

export default PersianDatePicker;
