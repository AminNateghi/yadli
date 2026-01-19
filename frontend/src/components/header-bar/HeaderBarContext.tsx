import { getFeedbackBadge, getNotificationBadge, getReminderBadge } from '@utils/authUtils';
import React, { createContext, useState, useContext, useEffect } from 'react';

type HeaderBarContextType = {
  title: string;
  setTitle: (title: string) => void;
  leftButtons: React.JSX.Element;
  setLeftButtons: (buttons: React.JSX.Element) => void;
  rightButtons: React.JSX.Element;
  setRightButtons: (buttons: React.JSX.Element) => void;
  backUrl?: string;
  setBackUrl: (url: string) => void;
  shouldNotify: boolean;
  shouldReminder: boolean;
  shouldFeedback: boolean;
};

const HeaderBarContext = createContext<HeaderBarContextType | undefined>(undefined);

export const useHeaderBarContext = () => {
  const context = useContext(HeaderBarContext);
  if (!context) {
    throw new Error('useHeaderBarContext must be used within a HeaderBarProvider');
  }
  return context;
};

export const HeaderBarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [title, setTitle] = useState<string>('');
  const [leftButtons, setLeftButtons] = useState<React.JSX.Element | null>(null);
  const [rightButtons, setRightButtons] = useState<React.JSX.Element | null>(null);
  const [backUrl, setBackUrl] = useState<string | undefined>('');
  const [shouldNotify, setShouldNotify] = useState<boolean>(false);
  const [shouldReminder, setShouldReminder] = useState<boolean>(false);
  const [shouldFeedback, setShouldFeedback] = useState<boolean>(false);

  useEffect(() => {
    const checkNeedBadge = async () => {
      try {
        setShouldNotify(getNotificationBadge());
        setShouldReminder(getReminderBadge());
        setShouldFeedback(getFeedbackBadge());
      } catch (error) {
        console.error('Failed to check storage notify');
      }
    };

    checkNeedBadge(); // Initial check
    const intervalId = setInterval(checkNeedBadge, 5000);

    return () => clearInterval(intervalId);
  }, [shouldNotify]);

  return (
    <HeaderBarContext.Provider
      value={{
        title,
        setTitle,
        leftButtons: leftButtons!,
        setLeftButtons,
        rightButtons: rightButtons!,
        setRightButtons,
        backUrl,
        setBackUrl,
        shouldNotify,
        shouldReminder,
        shouldFeedback,
      }}
    >
      {children}
    </HeaderBarContext.Provider>
  );
};
