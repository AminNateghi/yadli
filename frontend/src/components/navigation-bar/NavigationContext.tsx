import React, { createContext, useState, useContext } from 'react';

type NavigationBarContextType = {
  navigationVisible: boolean;
  setNavigationVisible: (visible: boolean) => void;
};

const NavigationBarContext = createContext<NavigationBarContextType | undefined>(undefined);

export const useNavigationBarContext = () => {
  const context = useContext(NavigationBarContext);
  if (!context) {
    throw new Error('useNavigationBarContext must be used within a NavigationBarProvider');
  }
  return context;
};

export const NavigationBarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [visible, setVisible] = useState<boolean>(true);

  return (
    <NavigationBarContext.Provider
      value={{
        navigationVisible: visible,
        setNavigationVisible: setVisible,
      }}
    >
      {children}
    </NavigationBarContext.Provider>
  );
};
