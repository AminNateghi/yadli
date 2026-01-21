import { useHeaderBarContext } from '@components/HeaderBarContext';
import { usePanelFeedbackCount } from '@services/panel-feedbackQuery';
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
  const { data: dataUser, isLoading: isLoadingUsers } = usePanelUserCount(true);
  const { data: dataFeedback, isLoading: isLoadingFeedbacks } = usePanelFeedbackCount(true);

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
        loading={isLoadingUsers}
        style={{ minWidth: 200 }}
      >
        <Paragraph>Total: {dataUser?.total}</Paragraph>
        <Paragraph>Active: {dataUser?.total! - dataUser?.disabled!} </Paragraph>
        <Paragraph>Disabled: {dataUser?.disabled}</Paragraph>
        <Paragraph>Online: {dataUser?.online}</Paragraph>
      </Card>

      <Card
        size='small'
        title='Feedback'
        extra={
          <Button
            size='small'
            onClick={() => handleNavigate(appRoute.page.feedbacks)}
          >
            List
          </Button>
        }
        loading={isLoadingFeedbacks}
        style={{ minWidth: 200 }}
      >
        <Paragraph>Total: {dataFeedback?.total}</Paragraph>
        <Paragraph color='red'>New: {dataFeedback?.sent}</Paragraph>
        <Paragraph color='blue'>Reads: {dataFeedback?.read}</Paragraph>
        <Paragraph color='green'>Answered: {dataFeedback?.responded}</Paragraph>
        <Paragraph>Closed: {dataFeedback?.closed}</Paragraph>
      </Card>
    </Flex>
  );
};

export default DashboardPage;
