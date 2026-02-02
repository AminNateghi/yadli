import React, { createContext, useState, useContext } from 'react';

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
  setShouldNotify: (status: boolean) => void;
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
  const [leftButtons, setLeftButtons] = useState<React.JSX.Element | null>(<></>);
  const [rightButtons, setRightButtons] = useState<React.JSX.Element | null>(<></>);
  const [backUrl, setBackUrl] = useState<string | undefined>('');
  const [shouldNotify, setShouldNotify] = useState<boolean>(false);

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
        setShouldNotify,
      }}
    >
      {children}
    </HeaderBarContext.Provider>
  );
};
