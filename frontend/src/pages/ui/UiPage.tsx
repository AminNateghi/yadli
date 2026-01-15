import { useEffect } from 'react';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Flex } from 'antd';
import { AddIcon } from '@assets/icons/AddIcon';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { BellIcon } from '@assets/icons/BellIcon';
import { ChartIcon } from '@assets/icons/ChartIcon';
import { DotsIcon } from '@assets/icons/DotsIcon';
import { EarthIcon } from '@assets/icons/EarthIcon';
import { EditIcon } from '@assets/icons/EditIcon';
import { HistoryIcon } from '@assets/icons/HistoryIcon';
import { TickIcon } from '@assets/icons/TickIcon';
import { FuelIcon } from '@assets/icons/FuelIcon';
import { ServiceIcon } from '@assets/icons/ServiceIcon';
import { MoneyIcon } from '@assets/icons/MoneyIcon';
import { CalculatorIcon } from '@assets/icons/CalculatorIcon';
import { ChatIcon } from '@assets/icons/ChatIcon';
import { CarIcon } from '@assets/icons/CarIcon';
import { ThemeIcon } from '@assets/icons/ThemeIcon';
import { LogOutIcon } from '@assets/icons/LogOutIcon';
import { Menu } from '@components/menu/Menu';
import { ChatPlusIcon } from '@assets/icons/ChatPlusIcon';

const UiPage: React.FC = () => {
  const { setTitle, setLeftButtons } = useHeaderBarContext();

  useEffect(() => {
    setTitle('UI Component');
    setLeftButtons(<Menu />);
  }, []);

  return (
    <Flex
      wrap
      gap={10}
    >
      <AddIcon />
      <ArrowIcon />
      <BellIcon />
      <ChartIcon />
      <DotsIcon />
      <EarthIcon />
      <EditIcon />
      <HistoryIcon />
      <TickIcon />
      <ServiceIcon />
      <MoneyIcon />
      <FuelIcon />
      <CalculatorIcon />
      <ChatIcon />
      <ChatPlusIcon />
      <CarIcon />
      <ThemeIcon />
      <LogOutIcon />
    </Flex>
  );
};

export default UiPage;
