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
        style={{ minWidth: 200 }}
      >
        <Paragraph>Total: {dataUser?.total}</Paragraph>
        <Paragraph>Active: {dataUser?.total! - dataUser?.disabled!} </Paragraph>
        <Paragraph>Disabled: {dataUser?.disabled}</Paragraph>
        <Paragraph>Online: {dataUser?.online}</Paragraph>
      </Card>
    </Flex>
  );
};

export default DashboardPage;
