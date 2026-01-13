import React, { createContext, useState, useContext } from 'react';

type HeaderBarContextType = {
  needReminder: boolean;
  setNeedReminder: (status: boolean) => void;
};

const ReminderContext = createContext<HeaderBarContextType | undefined>(undefined);

export const useReminderContext = () => {
  const context = useContext(ReminderContext);
  if (!context) {
    throw new Error('useReminderContext must be used within a ReminderProvider');
  }
  return context;
};

export const ReminderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [needReminder, setNeedReminder] = useState<boolean>(false);

  return (
    <ReminderContext.Provider
      value={{
        needReminder,
        setNeedReminder,
      }}
    >
      {children}
    </ReminderContext.Provider>
  );
};
