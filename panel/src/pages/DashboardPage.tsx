import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { usePanelUserCount } from '@services/userQuery';
import { Button, Card, Flex, Typography } from 'antd';
import { useEffect } from 'react';

const { Paragraph } = Typography;

const DashboardPage: React.FC = () => {
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();

  // Query
  const { data: dataUser, isLoading } = usePanelUserCount(true);

  useEffect(() => {
    setTitle('Dashboard');
    setRightButtons(<Button>Logout</Button>);
    setLeftButtons(<Button>ll</Button>);
  }, []);

  return (
    <Flex gap={10}>
      <Card
        size='small'
        title='Users'
        loading={isLoading}
      >
        <Paragraph>Total: {dataUser}</Paragraph>
        <Paragraph>Active: 0 </Paragraph>
        <Paragraph>Disabled: 0</Paragraph>
      </Card>
    </Flex>
  );
};

export default DashboardPage;
