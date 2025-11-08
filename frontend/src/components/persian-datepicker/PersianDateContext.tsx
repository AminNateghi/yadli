// fileName: PersianDateContext.tsx
import React, { createContext, useState, useContext, useEffect, useMemo, Dispatch, SetStateAction } from 'react';
import { DateProps, normalizeMonth, toJalali } from './components/jalaliUtils';

export type CalendarMode = 'days' | 'monthSelector' | 'yearSelector';

type PersianDateContextType = {
  defaultDate: DateProps | undefined;
  setDefaultDate: (date: DateProps | undefined) => void;
  selectedDate: DateProps;
  // FIX: Use React's SetStateAction type to allow both:
  // 1. setSelectedDate(DateProps)
  // 2. setSelectedDate(prev => DateProps)
  setSelectedDate: Dispatch<SetStateAction<DateProps>>;
  calendarMode: CalendarMode;
  setCalendarMode: (mode: CalendarMode) => void;
  nextMonth: () => void;
  prevMonth: () => void;
  nextYear: () => void;
  prevYear: () => void;
};

// Define a safe fallback date (e.g., today's date)
const getTodayJalali = (): DateProps => {
  const now = new Date();
  return toJalali(now.getFullYear(), now.getMonth() + 1, now.getDate());
};

const initialDate: DateProps = getTodayJalali();

const PersianDateContext = createContext<PersianDateContextType | undefined>(undefined);

export const usePersianDateContext = () => {
  const context = useContext(PersianDateContext);
  if (!context) {
    throw new Error('usePersianDateContext must be used within a PersianDateProvider');
  }
  return context;
};

export const PersianDateProvider: React.FC<{
  children: React.ReactNode;
  initialDateProp?: DateProps | null;
}> = ({ children, initialDateProp }) => {
  const initialSelectedDate = initialDateProp && initialDateProp.year ? initialDateProp : initialDate;

  const [defaultDate, setDefaultDate] = useState<DateProps | undefined>(initialDateProp || undefined);
  const [selectedDate, setSelectedDate] = useState<DateProps>(initialSelectedDate);
  const [mode, setCalendarMode] = useState<CalendarMode>('days');

  useEffect(() => {
    if (defaultDate && defaultDate.year) {
      if (
        defaultDate.year !== selectedDate.year ||
        defaultDate.month !== selectedDate.month ||
        defaultDate.day !== selectedDate.day
      ) {
        setSelectedDate(defaultDate);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultDate]);

  const nextMonth = () => {
    const { year, month } = normalizeMonth(selectedDate.year, selectedDate.month + 1);
    setSelectedDate(prev => ({ ...prev, year, month }));
  };

  const prevMonth = () => {
    const { year, month } = normalizeMonth(selectedDate.year, selectedDate.month - 1);
    setSelectedDate(prev => ({ ...prev, year, month }));
  };

  const nextYear = () => {
    setSelectedDate(prev => ({ ...prev, year: prev.year + 1 }));
  };

  const prevYear = () => {
    setSelectedDate(prev => ({ ...prev, year: prev.year - 1 }));
  };

  const contextValue = useMemo(
    () => ({
      defaultDate,
      setDefaultDate,
      selectedDate,
      setSelectedDate,
      calendarMode: mode,
      setCalendarMode,
      nextMonth,
      prevMonth,
      nextYear,
      prevYear,
    }),
    [defaultDate, selectedDate, mode]
  );

  return <PersianDateContext.Provider value={contextValue}>{children}</PersianDateContext.Provider>;
};
