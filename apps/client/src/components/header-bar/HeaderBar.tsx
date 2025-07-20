import React from 'react';
import { Flex } from 'antd';
import { useHeaderBarContext } from './HeaderBarContext';

const HeaderBar: React.FC = () => {
  const { title, leftButtons, rightButtons } = useHeaderBarContext();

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
      <div style={{ display: 'flex', alignItems: 'flex-start' }}>{leftButtons}</div>
      <div style={{ fontSize: '18px', fontWeight: 'bold', flexShrink: 0 }}>{title}</div>
      <div style={{ display: 'flex', alignItems: 'flex-end' }}>{rightButtons}</div>
    </Flex>
  );
};

export default HeaderBar;
