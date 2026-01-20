import { useHeaderBarContext } from '@components/HeaderBarContext';
import { usePanelUserCount } from '@services/userQuery';
import { appRoute } from '@utils/appRouter';
import { useNavigateFunction } from '@utils/navigationUtils';
import { Button, Card, Flex, Typography } from 'antd';
import { useEffect } from 'react';

const { Paragraph } = Typography;

const DashboardPage: React.FC = () => {
  const navigate = useNavigateFunction();
  const { setTitle, setRightButtons } = useHeaderBarContext();

  // Query
  const { data: dataUser, isLoading } = usePanelUserCount(true);

  useEffect(() => {
    setTitle('Dashboard');
    setRightButtons(<Button>Logout</Button>);
  }, []);

  const handleNavigate = (path: string) => {
    navigate(path);
  };

  return (
    <Flex gap={10}>
      <Card
        size='small'
        title='Users'
        extra={
          <Button
            size='small'
            onClick={() => handleNavigate(appRoute.page.users)}
          >
            List
          </Button>
        }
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
