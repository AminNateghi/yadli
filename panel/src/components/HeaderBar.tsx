import React from 'react';
import { Flex } from 'antd';
import { useHeaderBarContext } from './HeaderBarContext';
import { Menu } from '@components/Menu';

export const HeaderBar: React.FC = () => {
  const { title, rightButtons } = useHeaderBarContext();

  return (
    <Flex
      justify='space-between'
      align='center'
      style={{
        width: '100%',
        height: '100%',
        padding: '0 10px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'flex-start', width: 80 }}>
        <Menu />
      </div>
      <div style={{ fontSize: 16, fontWeight: 'bold', flexShrink: 0 }}>{title}</div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', width: 80 }}>{rightButtons}</div>
    </Flex>
  );
};
