import { useEffect } from 'react';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { Flex } from 'antd';
import { AddIcon } from '@assets/icons/AddIcon';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { BellIcon } from '@assets/icons/BellIcon';
import { BookIcon } from '@assets/icons/BookIcon';
import { ChartIcon } from '@assets/icons/ChartIcon';
import { DotsIcon } from '@assets/icons/DotsIcon';
import { EarthIcon } from '@assets/icons/EarthIcon';
import { EditIcon } from '@assets/icons/EditIcon';
import { HistoryIcon } from '@assets/icons/HistoryIcon';
import { TickIcon } from '@assets/icons/TickIcon';
import { FuelIcon } from '@assets/icons/FuelIcon';
import { ServiceIcon } from '@assets/icons/ServiceIcon';
import { MoneyIcon } from '@assets/icons/MoneyIcon';

const UiPage: React.FC = () => {
  const { setTitle } = useHeaderBarContext();

  useEffect(() => {
    setTitle('UI Component');
  }, []);

  return (
    <Flex
      wrap
      gap={10}
    >
      <AddIcon />
      <ArrowIcon />
      <BellIcon />
      <BookIcon />
      <ChartIcon />
      <DotsIcon />
      <EarthIcon />
      <EditIcon />
      <HistoryIcon />
      <TickIcon />
      <ServiceIcon />
      <MoneyIcon />
      <FuelIcon />
    </Flex>
  );
};

export default UiPage;
