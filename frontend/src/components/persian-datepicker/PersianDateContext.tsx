import React, { createContext, useState, useContext, useEffect } from 'react';
import { DateProps, normalizeMonth, toJalali } from './components/jalaliUtils';

export type CalendarMode = 'days' | 'monthSelector';

type PersianDateContextType = {
  defaultDate: DateProps;
  setDefaultDate: (date: DateProps) => void;
  selectedDate: DateProps;
  setSelectedDate: (date: DateProps) => void;
  calendarMode: CalendarMode;
  setCalendarMode: (mode: CalendarMode) => void;
  nextMonth: () => void;
  prevMonth: () => void;
  nextYear: () => void;
  prevYear: () => void;
};

const PersianDateContext = createContext<PersianDateContextType | undefined>(undefined);

export const usePersianDateContext = () => {
  const context = useContext(PersianDateContext);
  if (!context) {
    throw new Error('usePersianDateContext must be used within a PersianDateProvider');
  }
  return context;
};

export const PersianDateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [defaultDate, setDefaultDate] = useState<DateProps>();
  const [selectedDate, setSelectedDate] = useState<DateProps>(defaultDate!);
  const [mode, setCalendarMode] = useState<CalendarMode>('days');

  useEffect(() => {
    if (defaultDate) {
      setSelectedDate(defaultDate);
    } else {
      const now = new Date();
      const nowJalali = toJalali(now.getFullYear(), now.getMonth() + 1, now.getDate());
      setSelectedDate(nowJalali);
    }
  }, [defaultDate]);

  useEffect(() => {
    console.log({ selectedDate });
  }, [selectedDate]);

  const nextMonth = () => {
    const normalized = normalizeMonth(selectedDate?.year!, selectedDate?.month! + 1);
    setSelectedDate(prev => ({ ...prev!, month: normalized.month }));
  };

  const prevMonth = () => {
    const normalized = normalizeMonth(selectedDate?.year!, selectedDate?.month! - 1);
    setSelectedDate(prev => ({ ...prev!, month: normalized.month }));
  };

  const nextYear = () => {
    const normalized = normalizeMonth(selectedDate?.year! + 1, selectedDate?.month!);
    setSelectedDate(prev => ({ ...prev!, year: normalized.year }));
  };

  const prevYear = () => {
    const normalized = normalizeMonth(selectedDate?.year! - 1, selectedDate?.month!);
    setSelectedDate(prev => ({ ...prev!, year: normalized.year }));
  };

  return (
    <PersianDateContext.Provider
      value={{
        defaultDate: defaultDate!,
        setDefaultDate,
        selectedDate: selectedDate!,
        setSelectedDate,
        calendarMode: mode,
        setCalendarMode,
        nextMonth,
        prevMonth,
        nextYear,
        prevYear,
      }}
    >
      {children}
    </PersianDateContext.Provider>
  );
};
